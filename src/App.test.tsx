import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { projects } from "./content";

describe("App", () => {
  it("shows one heading, the role, and the email", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Leo Wong" })).toBeVisible();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Full stack developer, Sydney")).toBeVisible();
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      "mailto:leoelicos@gmail.com",
    );
  });

  it("lists each live project with its site and code", () => {
    render(<App />);

    const work = screen.getByRole("region", { name: "Work" });
    const articles = within(work).getAllByRole("article");
    expect(articles).toHaveLength(projects.length);

    for (const project of projects) {
      const article = within(work).getByRole("article", { name: project.name });
      expect(within(article).getByRole("heading", { level: 3, name: project.name })).toBeVisible();

      const live = project.facts.find((fact) => fact.term === "Live");
      expect(live?.href).toBeDefined();
      const site = within(article).getByRole("link", { name: live!.detail });
      expect(site).toHaveAttribute("href", live!.href);
      expect(site).toHaveAttribute("target", "_blank");

      const website = project.links.find((link) => link.label === "Website");
      const code = project.links.find((link) => link.label === "Code");
      expect(website).toBeDefined();
      expect(code).toBeDefined();
      expect(within(article).getByRole("link", { name: "Website" })).toHaveAttribute(
        "href",
        website!.href,
      );
      expect(within(article).getByRole("link", { name: "Code" })).toHaveAttribute(
        "href",
        code!.href,
      );
    }

    expect(
      screen.getByText("iPhone and Android are not in the stores yet"),
    ).toBeVisible();
  });

  it("lists the web skills and the section links", () => {
    const { container } = render(<App />);

    for (const skill of ["React", "TypeScript", "Node.js", "Express", "MongoDB"]) {
      expect(screen.getByText(skill)).toBeVisible();
    }
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#content",
    );
    expect(screen.getByRole("navigation", { name: "Sections" })).toBeVisible();
    const scene = container.querySelector(".scene");
    expect(scene).toHaveAttribute("aria-hidden", "true");
    expect(scene?.querySelector("img[src='/bg/car.png']")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Stop motion" }));
    expect(screen.getByRole("button", { name: "Play motion" })).toBeVisible();
  });
});
