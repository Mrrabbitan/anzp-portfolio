"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useState } from "react";
import { Nav } from "@/components/nav";
import { CommandPalette } from "@/components/command-palette";
import { Footer } from "@/components/footer";

export function Providers({ children }: { children: React.ReactNode }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <Nav onCmdOpen={() => setCmdOpen(true)} />
      <CommandPalette open={cmdOpen} setOpen={setCmdOpen} />
      <main>{children}</main>
      <Footer />
    </NextThemesProvider>
  );
}
