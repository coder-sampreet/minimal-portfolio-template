export type SiteConfig = {
  title: string;
  description: string;
};

export const siteConfig: SiteConfig = {
  title: "minimal-portfolio-template",
  description: "",
};

export type NavigationLink = {
  label: string;
  href: string;
};

export const navigationLinks: NavigationLink[] = [
  { label: "Hello", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Connect", href: "/connect" },
];
