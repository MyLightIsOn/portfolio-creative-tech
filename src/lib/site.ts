/** Placeholder details: edit these. */
export const site = {
  name: "Lawrence Moore",
  role: "Creative Technologist & Design Engineering",
  description: "A galaxy made from every commit.",
  links: [
    { label: "Email", href: "/email" },
    { label: "Résumé", href: "/lawrence-moore-resume.pdf" },
    { label: "GitHub", href: "https://github.com/MyLightIsOn" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lawrence-moore-ux" },
  ],
};

/** The share tags every page has. A page's own openGraph replaces the whole object, so spread this into it. */
export const openGraph = { siteName: site.name, locale: "en_US" };
