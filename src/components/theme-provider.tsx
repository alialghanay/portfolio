"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// The theme script only has to run from the server's HTML. Switching language
// remounts the root layout, and React reports an error for executable scripts
// created in the browser, so there it is marked as inert data.
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "application/json" };

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider scriptProps={scriptProps} {...props}>
      {children}
    </NextThemesProvider>
  );
}
