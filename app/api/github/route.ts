import { NextRequest, NextResponse } from "next/server";

// GET /api/github?user=<login>
// Returns: { pinned: Repo[], all: Repo[] }
//
// Security note: this route uses a server-only token (process.env.GITHUB_TOKEN).
// In Vercel, set the env var in the project settings.
//
// Notes on the dual query:
// - Pinned: queried via `user(login)` so it works without OAuth scopes.
// - All (incl. private): queried via `viewer` — only resolves when the token
//   actually belongs to the same login as `user`. This is the recommended path
//   for surfacing the owner's private repositories with NDA-locked cards.

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            name
            description
            url
            stargazerCount
            forkCount
            pushedAt
            primaryLanguage { name color }
          }
        }
      }
    }
    viewer {
      login
      repositories(
        first: 100
        ownerAffiliations: [OWNER]
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        nodes {
          name
          description
          url
          isPrivate
          stargazerCount
          forkCount
          pushedAt
          primaryLanguage { name color }
          repositoryTopics(first: 5) {
            nodes { topic { name } }
          }
        }
      }
    }
  }
`;

export const revalidate = 3600;

type Repo = {
  name: string;
  description?: string | null;
  url?: string | null;
  isPrivate?: boolean;
  stargazerCount?: number;
  forkCount?: number;
  pushedAt?: string;
  primaryLanguage?: { name: string; color: string } | null;
  topics?: string[];
};

export async function GET(req: NextRequest) {
  const user = req.nextUrl.searchParams.get("user");
  if (!user) return NextResponse.json({ error: "missing user" }, { status: 400 });

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json(
      { pinned: [], all: [], error: "GITHUB_TOKEN not configured" },
      { status: 200 }
    );
  }

  try {
    const r = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query: QUERY, variables: { login: user } }),
      next: { revalidate: 3600 }
    });

    const j = await r.json();
    const pinned: Repo[] = j?.data?.user?.pinnedItems?.nodes ?? [];

    // viewer.repositories only resolves when the token owner === ?user= login
    const viewerLogin: string | undefined = j?.data?.viewer?.login;
    const matchesViewer = viewerLogin?.toLowerCase() === user.toLowerCase();
    const rawAll: any[] = matchesViewer
      ? j?.data?.viewer?.repositories?.nodes ?? []
      : [];

    const all: Repo[] = rawAll.map((n) => ({
      name: n.name,
      description: n.description,
      url: n.url,
      isPrivate: !!n.isPrivate,
      stargazerCount: n.stargazerCount ?? 0,
      forkCount: n.forkCount ?? 0,
      pushedAt: n.pushedAt,
      primaryLanguage: n.primaryLanguage ?? null,
      topics:
        n.repositoryTopics?.nodes?.map((t: any) => t?.topic?.name).filter(Boolean) ?? []
    }));

    return NextResponse.json({ pinned, all, viewerLogin: viewerLogin ?? null }, {
      status: 200
    });
  } catch (e: any) {
    return NextResponse.json(
      { pinned: [], all: [], error: String(e) },
      { status: 200 }
    );
  }
}
