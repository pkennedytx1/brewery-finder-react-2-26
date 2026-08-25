// Runs in Node — see vitest.e2e.config.js
import puppeteer from 'puppeteer'
import { describe, it, expect, beforeAll, afterAll } from 'vitest'

let browser
let page

describe('Brewery search E2E', () => {
    beforeAll(async () => {
        browser = await puppeteer.launch({
            headless: process.env.E2E_HEADED !== 'true',
        })
        page = await browser.newPage()
        await page.goto('http://localhost:5173')
    }, 30000)

    afterAll(async () => {
        await browser?.close()
    })

    it('shows results when searching for a city', async () => {
        await page.type('#city-search-input', 'Austin')
        await page.click('button[type="submit"]')

        await page.waitForSelector('.brewery-card', { timeout: 10000 })

        const cards = await page.$$('.brewery-card')
        expect(cards.length).toBeGreaterThan(0)
    }, 15000)
})
