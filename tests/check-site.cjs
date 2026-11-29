/**
 * Opens every page in the sitemap (plus one enrolment page and the 404 page) at desktop and phone
 * width, and reports anything wrong: bad status, console errors, broken images, sideways scrolling,
 * and internal links that don't resolve.
 *
 *   npm run check                         # against http://localhost:3260
 *   BASE=https://quality-care.co.ke npm run check
 *   CHROME=/path/to/chrome npm run check  # if Chrome isn't at the usual place
 */
const fs = require("fs")
const { chromium } = require("playwright-core")

const BASE = (process.env.BASE || "http://localhost:3260").replace(/\/$/, "")
const CHROME = process.env.CHROME || ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => fs.existsSync(p))
const SIZES = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "phone", width: 390, height: 844 },
]

async function pagesToCheck() {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  const calendar = await (await fetch(`${BASE}/calendar/`)).text()
  const enrol = calendar.match(/href="(\/enrol\/[^"]+)"/)
  if (enrol) paths.push(enrol[1])
  return { paths: [...new Set(paths)], missing: "/this-page-does-not-exist/" }
}

;(async () => {
  const { paths, missing } = await pagesToCheck()
  const browser = await chromium.launch(CHROME ? { executablePath: CHROME } : {})
  const problems = []
  const links = new Set()

  for (const size of SIZES) {
    const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, reducedMotion: "reduce" })
    for (const path of [...paths, missing]) {
      const page = await context.newPage()
      const errors = []
      page.on("pageerror", (e) => errors.push(e.message))
      page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()))
      let res
      try {
        res = await page.goto(BASE + path, { waitUntil: "load", timeout: 60_000 })
        await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {})
      } catch (e) {
        problems.push(`${size.name} ${path}: didn't load (${e.message.split("\n")[0]})`)
        await page.close()
        continue
      }
      // Scroll through so lazy images load.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 40))
        }
      })
      await page.waitForTimeout(400)
      // The map loads only on request: load it too, so anything the security policy blocks shows up.
      const showMap = page.getByRole("button", { name: "Show map" })
      if (await showMap.count()) {
        await showMap.click()
        await page.waitForTimeout(3000)
        if (!(await page.locator("iframe[src*='google.com/maps']").count())) errors.push("the map didn't load after pressing Show map")
      }
      const info = await page.evaluate(() => ({
        sideways: document.documentElement.scrollWidth - window.innerWidth,
        broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
        links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
      }))
      info.links.forEach((l) => links.add(l.split("#")[0]))
      const expected = path === missing ? 404 : 200
      const where = `${size.name} ${path}`
      if (res.status() !== expected) problems.push(`${where}: status ${res.status()}, expected ${expected}`)
      if (info.sideways > 0) problems.push(`${where}: scrolls sideways by ${info.sideways}px`)
      info.broken.forEach((src) => problems.push(`${where}: broken image ${src}`))
      errors.forEach((e) => problems.push(`${where}: ${e.slice(0, 160)}`))
      await page.close()
    }
    await context.close()
  }
  await browser.close()

  for (const link of links) {
    const res = await fetch(BASE + link, { redirect: "follow" })
    if (res.status >= 400) problems.push(`link ${link}: status ${res.status}`)
  }

  const checked = (paths.length + 1) * SIZES.length
  if (problems.length) {
    console.log(problems.join("\n"))
    console.log(`\n${problems.length} problem(s) across ${checked} page views and ${links.size} links.`)
    process.exit(1)
  }
  console.log(`All good: ${checked} page views (${paths.length} pages + 404, desktop and phone) and ${links.size} internal links.`)
})()
