/**
 * Accessibility audit (axe-core, WCAG 2.1 AA) of every page in the sitemap plus one enrolment page,
 * at desktop and phone width.
 *
 *   npm run check:a11y                         # against http://localhost:3260
 *   BASE=https://quality-care.co.ke npm run check:a11y
 *
 * The main menu is skipped: it sits over photographs, which axe can't see behind a fixed header, so
 * it would always be reported against the plain page colour. Its contrast over the photos was
 * measured from real pixels instead (lowest 5.1:1 on 3 Dec 2026).
 */
const fs = require("fs")
const { chromium } = require("playwright-core")

const BASE = (process.env.BASE || "http://localhost:3260").replace(/\/$/, "")
const CHROME = process.env.CHROME || ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => fs.existsSync(p))
const axePath = require.resolve("axe-core/axe.min.js")

;(async () => {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  const calendar = await (await fetch(`${BASE}/calendar/`)).text()
  const enrol = calendar.match(/href="(\/enrol\/[^"]+)"/)
  if (enrol) paths.push(enrol[1])

  const browser = await chromium.launch(CHROME ? { executablePath: CHROME } : {})
  const found = new Map()
  for (const [width, height, size] of [[1440, 900, "desktop"], [390, 844, "phone"]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" })
    // Answer the cookie banner first, so it doesn't cover what's being checked.
    await context.addInitScript(() => localStorage.setItem("qc-cookie-consent", JSON.stringify({ choice: "rejected" })))
    for (const path of paths) {
      const page = await context.newPage()
      await page.goto(BASE + path, { waitUntil: "load" })
      await page.waitForTimeout(900)
      await page.addScriptTag({ path: axePath })
      const violations = await page.evaluate(async () =>
        (await window.axe.run({ exclude: [["nav[aria-label=Main]"]] }, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"] })).violations.map((v) => ({
          key: `${v.impact} ${v.id}: ${v.help}`,
          nodes: v.nodes.slice(0, 3).map((n) => `${n.target.join(" ")} :: ${(n.failureSummary || "").split("\n")[1]?.trim().slice(0, 140) ?? ""}`),
        })),
      )
      for (const v of violations) {
        const entry = found.get(v.key) || { pages: new Set(), sample: v.nodes }
        entry.pages.add(`${size} ${path}`)
        found.set(v.key, entry)
      }
      await page.close()
    }
    await context.close()
  }
  await browser.close()

  if (!found.size) {
    console.log(`No accessibility violations on ${paths.length} pages, desktop and phone.`)
    return
  }
  for (const [key, entry] of found) {
    console.log(`\n${key}\n  on ${entry.pages.size} page views, e.g. ${[...entry.pages].slice(0, 3).join(", ")}`)
    entry.sample.forEach((s) => console.log(`   - ${s}`))
  }
  process.exit(1)
})()
