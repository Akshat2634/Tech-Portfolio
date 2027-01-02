import { test, expect } from "@playwright/test"

const scenes = [
  [".intro", ".prints"],
  [".intro", ".print[aria-hidden]"],
  [".bio", "ul"],
  ["#experience", ".chapter-title"],
  [".experience-entry", ".career-card"],
  [".education-entry", ".education-card"],
  ["#skills", ".stack-orbit"],
  [".contact-signal", ".signal-envelope"],
  [".portfolio-footer", ".footer-name-first"],
] as const

test("wheel easing yields to history navigation and live motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  const root = page.locator("html")
  await expect(root).toHaveClass(/\blenis\b/)
  await page.getByRole("link", { name: "My experience" }).click()
  await expect(page.locator("#experience .chapter-title")).toBeInViewport()
  await page.mouse.move(500, 420)
  await page.mouse.wheel(0, 520)
  await page.waitForFunction(() => document.documentElement.classList.contains("lenis-smooth"))
  await page.goBack()
  await expect(root).not.toHaveClass(/lenis-smooth/)
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(root).not.toHaveClass(/\blenis\b/)
  await expect(page.locator(".motion-toggle")).toBeDisabled()
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await expect(root).toHaveClass(/\blenis\b/)
  await page.getByRole("button", { name: "Pause animations" }).click()
  await expect(root).not.toHaveClass(/\blenis\b/)
  await expect(page.locator("#systems")).toHaveCSS("clip-path", "none")
  await expect(page.locator(".reading-progress")).toHaveCSS("animation-name", "none")
})

test("the cover and chapter transitions follow document scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await expect(page.locator("[data-motion]")).toHaveAttribute(
    "data-motion",
    "on",
  )
  for (const [source, target] of scenes) {
    const scene = page.locator(source).first()
    const graphic = scene.locator(target).first()
    const pose = () =>
      graphic.evaluate((element) => {
        const style = getComputedStyle(element)
        return JSON.stringify([style.transform, style.translate, style.rotate])
      })
    async function place(top: number) {
      await scene.evaluate(
        (element, offset) =>
          window.scrollTo({
            top: element.getBoundingClientRect().top + scrollY - offset,
            behavior: "instant",
          }),
        top,
      )
    }
    const initial = await pose()
    const enteringTop = source === ".intro" ? -150 : 820
    await place(enteringTop)
    await expect
      .poll(pose, { message: `${source} must move into view` })
      .not.toBe(initial)
    const entering = await pose()
    await place(source === ".intro" ? -320 : 350)
    await expect
      .poll(pose, {
        message: `${source} must continue moving as the page scrolls`,
      })
      .not.toBe(entering)
  }
})

test("lower-page scenes stay still under reduced motion and preserve mobile content", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  const pageErrors: string[] = []
  page.on("pageerror", (error) => pageErrors.push(error.message))
  await page.goto("/")
  await expect(page.locator("[data-motion]")).toHaveAttribute(
    "data-motion",
    "off",
  )
  for (const [source, target] of scenes) {
    await expect(
      page.locator(source).first().locator(target).first(),
    ).toHaveCSS("animation-name", "none")
  }
  await expect(
    page.getByRole("heading", { name: "Work Experience", exact: true }),
  ).toBeVisible()
  await expect(
    page.getByRole("heading", { name: "Education", exact: true }),
  ).toBeVisible()
  await expect(
    page.getByRole("textbox", { name: "Message", exact: true }),
  ).toBeEditable()
  await expect(
    page.getByRole("link", { name: "Back to top", exact: true }),
  ).toHaveAttribute("href", "#home")
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  expect(pageErrors).toEqual([])
})
