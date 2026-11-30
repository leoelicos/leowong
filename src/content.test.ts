import { describe, expect, it } from "vitest";
import { projects } from "./content";

describe("projects", () => {
  it("has unique names and a live site plus source for each entry", () => {
    const names = projects.map((project) => project.name);
    expect(names).toEqual([...new Set(names)]);
    expect(names).toEqual([
      "ingré",
      "kiddin’",
      "shopr",
      "moovee",
      "Readr",
      "Clima",
      "typr",
      "Kiddle",
    ]);

    for (const project of projects) {
      const live = project.facts.find((fact) => fact.term === "Live");
      expect(live, `${project.name} needs a Live fact`).toBeDefined();
      expect(live!.href).toMatch(/^https:\/\//);
      expect(live!.detail.length).toBeGreaterThan(0);

      const website = project.links.find((link) => link.label === "Website");
      const code = project.links.find((link) => link.label === "Code");
      expect(website?.href).toBe(live!.href);
      expect(code?.href).toMatch(/^https:\/\/github.com\/leoelicos\//);
    }
  });
});
