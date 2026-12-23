export const site = {
  name: "Lawrence Moore",
  role: "Creative Technology & Design Engineering",
  description: "Design engineer. Product design, front-end engineering, accessibility and AI systems.",
  links: [
    { label: "Résumé", href: "/lawrence-moore-resume.pdf" },
    { label: "GitHub", href: "https://github.com/MyLightIsOn" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lawrence-moore-ux" },
  ],
};

/** The share tags every page has. A page's own openGraph replaces the whole object, so spread this into it. */
export const openGraph = { siteName: site.name, locale: "en_US" };
