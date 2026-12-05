import { test } from '@playwright/test'

//hooks
test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locator syntax relues', async ({ page }) => {
    //通过Tag Name定位
    await page.locator('input').first().click()

    //通过ID定位
    await page.locator('#inputEmail1')

    //通过Class Name定位
    await page.locator('.input-full-width')

    //通过Attribute定位
    await page.locator('[placeholder="Email"]')

    //通过组合定位
    await page.locator('[placeholder="Email"][type="email"]')

    //通过CSS定位
    await page.locator('input[placeholder="Email"]')
})


test('User facing locators', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email' }).first().click()
    await page.getByRole('button', { name: 'Sign in' }).first().click()

    await page.getByLabel('Email').first().click()
})