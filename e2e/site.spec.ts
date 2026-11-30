import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const liveSites = [
  { name: "ingre.vercel.app", href: "https://ingre.vercel.app/" },
  { name: "kiddin.onrender.com", href: "https://kiddin.onrender.com/" },
  { name: "shopr-seven.vercel.app", href: "https://shopr-seven.vercel.app/" },
  { name: "mooovee.vercel.app", href: "https://mooovee.vercel.app/" },
  { name: "readr-murex.vercel.app", href: "https://readr-murex.vercel.app/" },
  { name: "leoelicos.github.io/clima", href: "https://leoelicos.github.io/clima/" },
  { name: "typr-zeta.vercel.app", href: "https://typr-zeta.vercel.app/" },
  { name: "leoelicos.github.io/kiddle", href: "https://leoelicos.github.io/kiddle/" },
] as const;

const projectNames = [
  "ingré",
  "kiddin’",
  "shopr",
  "moovee",
  "Readr",
  "Clima",
  "typr",
  "Kiddle",
] as const;

test("the page names Leo Wong and links the live work", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Leo Wong, full stack developer in Sydney");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Leo Wong");
  await expect(page.getByRole("link", { name: "Email" })).toHaveAttribute(
    "href",
    "mailto:leoelicos@gmail.com",
  );
  await expect(page.getByRole("img", { name: "Leo Wong" })).toBeVisible();
  await expect(page.locator(".scene")).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator(".scene img[src='/bg/car.png']")).toBeAttached();

  const work = page.getByRole("region", { name: "Work" });
  for (const name of projectNames) {
    await expect(work.getByRole("heading", { level: 3, name })).toBeVisible();
  }
  for (const site of liveSites) {
    const link = work.getByRole("link", { name: site.name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", site.href);
  }
});

test("the page has no accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("a phone can reach contact without a menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page.getByRole("link", { name: "leoelicos@gmail.com" })).toBeVisible();
});

test("a 320px screen shows the work without sideways scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  await page.getByRole("link", { name: "Work" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Work" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "ingré" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "Kiddle" })).toBeVisible();
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return { scrollWidth: root.scrollWidth, clientWidth: root.clientWidth };
  });
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("keeps the name and does not move the car", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Leo Wong");
    const car = page.locator(".scene img[src='/bg/car.png']");
    await expect(car).toBeAttached();
    const carLayer = page.locator(".scene-layer").filter({
      has: page.locator("img[src='/bg/car.png']"),
    });
    await expect(carLayer).toHaveCSS("transform", "none");
  });
});
