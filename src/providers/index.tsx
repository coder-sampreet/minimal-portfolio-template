import type { ReactNode } from "react";

import { ThemeProvider } from "./theme-provider";

type RootProviderProps = {
  children: ReactNode;
};
export const RootProvider = ({ children }: RootProviderProps) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
};
