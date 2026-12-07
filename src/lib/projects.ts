import type { Project } from "./types";

/** The four showcased projects. Repos are "owner/name". */
export const projects: Project[] = [
  {
    id: "a11y-logger",
    title: "a11y-logger",
    tint: "#8fb8ff",
    repos: ["MyLightIsOn/a11y-logger-cloud", "MyLightIsOn/a11y-logger-v4", "MyLightIsOn/a11y-logger-web"],
  },
  { id: "panoply-english", title: "panoply-english", tint: "#ffc38f", repos: ["MyLightIsOn/panoply-english"] },
  { id: "practice-chinese", title: "practice-chinese", tint: "#9fe6c0", repos: ["MyLightIsOn/practice-chinese"] },
  { id: "cookie-dough", title: "cookie-dough", tint: "#d3a8ff", repos: ["MyLightIsOn/cookie-dough"] },
];
