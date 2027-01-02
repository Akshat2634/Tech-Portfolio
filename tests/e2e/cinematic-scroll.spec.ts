import { test, expect, type Page } from "@playwright/test"

async function scrub(page: Page, progress: number) {
  await page.locator("#systems").evaluate((element, value) => {
    const start = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: start + (element.clientHeight - innerHeight) * value,
      behavior: "instant",
    })
  }, progress)
}

test("the cinematic model scrubs continuously and reverses within the same chapter", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await expect(page.locator("[data-motion]")).toHaveAttribute(
    "data-motion",
    "on",
  )

  const selected = page.locator("header nav a[aria-current]")
  const skills = page.locator("#skills")
  await skills.evaluate(section => section.scrollIntoView({ behavior: "instant" }))
  await expect(selected).toHaveAttribute("href", "#skills")
  const camera = () =>
    page
      .locator(".film-engine")
      .evaluate((element) => getComputedStyle(element).transform)
  const initial = await camera()
  await scrub(page, 0.12)
  await expect.poll(camera).not.toBe(initial)
  await expect(selected).toHaveCount(0)
  await expect(page.locator(".film-copy-0")).toHaveCSS("opacity", "1")
  const first = await camera()
  await scrub(page, 0.17)
  await expect.poll(camera).not.toBe(first)
  await expect(page.locator(".film-copy-0")).toHaveCSS("opacity", "1")
  await scrub(page, 0.48)
  await expect(page.locator(".film-copy-1")).toHaveCSS("opacity", "1")
  await expect(page.locator(".film-ghost > span").nth(1)).toHaveCSS(
    "opacity",
    "0.07",
  )
  expect(
    await page
      .locator(".film-sticky")
      .evaluate((element) => element.getBoundingClientRect().top),
  ).toBe(0)
  await scrub(page, 0.12)
  await expect.poll(camera).toBe(first)
  await skills.evaluate(section => section.scrollIntoView({ behavior: "instant" }))
  await expect(selected).toHaveAttribute("href", "#skills")
})

test("phone chapters remain readable through both handoffs and reverse taps", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 375, height: 667 },
    hasTouch: true,
    reducedMotion: "no-preference",
  })
  await page.goto("/")
  await expect(page.locator("[data-motion]")).toHaveAttribute("data-motion", "on")
  const stage = page.locator(".film-sticky")
  await expect(stage).toHaveCSS("position", "sticky")
  await expect(page.locator("html")).not.toHaveClass(/\blenis\b/)
  const frame = () => page.locator("#systems").evaluate(el => getComputedStyle(el).clipPath)
  const closed = await frame()
  await scrub(page, -0.6)
  await expect.poll(frame).not.toBe(closed)
  const entering = await frame()
  expect(entering).toMatch(/round/)
  await scrub(page, -0.3)
  await expect.poll(frame).not.toBe(entering)
  await expect.poll(frame).toMatch(/round/)
  await scrub(page, -0.6)
  await expect.poll(frame).toBe(entering)
  const visible = stage.locator(".film-copy:visible")
  const progress = () => stage.locator(".film-chapters i").nth(1).evaluate(line =>
    new DOMMatrixReadOnly(getComputedStyle(line).transform).a,
  )
  await scrub(page, 0.31)
  await expect.poll(frame).toBe("inset(0px)")
  await expect(visible).toHaveClass(/film-copy-0/)
  await expect.poll(progress).toBe(0)
  await scrub(page, 0.68)
  await expect(visible).toHaveClass(/film-copy-2/)
  await expect.poll(progress).toBe(1)
  for (const index of [1, 0, 2]) {
    await stage.locator(".film-chapters button").nth(index).tap()
    await expect(visible).toHaveClass(new RegExp(`film-copy-${index}`))
    await expect(visible).toHaveCSS("opacity", "1")
    const copy = await visible.boundingBox()
    const art = await stage.locator(".film-art").boundingBox()
    const controls = await stage.locator(".film-chapters").boundingBox()
    expect(copy!.y + copy!.height).toBeLessThanOrEqual(art!.y)
    expect(art!.y + art!.height).toBeLessThanOrEqual(controls!.y)
    await expect(stage.getByRole("link")).toBeInViewport({ ratio: 1 })
  }
  await page.setViewportSize({ width: 667, height: 375 })
  await expect(stage).toHaveCSS("position", "relative")
  await expect(stage.locator(".film-stack:visible")).toHaveCount(3)
  await page.close()
})

test("reduced motion presents all cinematic chapters in normal document flow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.locator("[data-motion]")).toHaveAttribute(
    "data-motion",
    "off",
  )
  await expect(page.locator(".film-sticky")).toHaveCSS("position", "relative")
  for (const title of [
    "Your usual format.",
    "Your firm’s definitions.",
    "A team of specialists.",
  ]) {
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible()
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
})

test("project workflow nodes follow document scrolling through their clipped card", async ({
  page,
}) => {
  test.skip(true, "Projects section is temporarily commented out; retain coverage for restoration.")
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await expect(page.locator("[data-motion]")).toHaveAttribute(
    "data-motion",
    "on",
  )
  const workflow = page.getByRole("group", { name: "CodeLens AI workflow" })
  const camera = () =>
    workflow
      .locator(".workflow-camera-node")
      .first()
      .evaluate((element) => getComputedStyle(element).transform)
  async function place(top: number) {
    await workflow.evaluate(
      (element, offset) =>
        window.scrollTo({
          top: element.getBoundingClientRect().top + scrollY - offset,
          behavior: "instant",
        }),
      top,
    )
  }
  const initial = await camera()
  await place(800)
  await expect.poll(camera).not.toBe(initial)
  const entering = await camera()
  await place(250)
  await expect.poll(camera).not.toBe(entering)
})
