import { NextRequest, NextResponse } from "next/server";

// GET /api/github?user=<login>
// Returns: { pinned: Repo[] }
//
// Security note: this route uses a server-only token (process.env.GITHUB_TOKEN).
// In Vercel, set the env var in the project settings.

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
            primaryLanguage { name color }
          }
        }
      }
    }
  }
`;

export const revalidate = 3600;

export async function GET(req: NextRequest) {
  const user = req.nextUrl.searchParams.get("user");
  if (!user) return NextResponse.json({ error: "missing user" }, { status: 400 });

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json(
      { pinned: [], error: "GITHUB_TOKEN not configured" },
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
    const pinned = j?.data?.user?.pinnedItems?.nodes ?? [];
    return NextResponse.json({ pinned }, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ pinned: [], error: String(e) }, { status: 200 });
  }
}
