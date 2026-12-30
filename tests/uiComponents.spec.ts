import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
})

test.describe('Form Layouts page', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    test('input fields', async ({ page }) => {
        const usingTheGridEmailInput = page.locator('nb-card', { hasText: "Using the Grid" })
            .getByRole('textbox', { name: "email" })

        await usingTheGridEmailInput.fill('test@test.com')
        await usingTheGridEmailInput.clear()
        await usingTheGridEmailInput.pressSequentially('test2@test.com')

        //generic assertion
        const inputValue = await usingTheGridEmailInput.inputValue()
        expect(inputValue).toEqual('test2@test.com')

        //loctor assertion
        await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')
    })

    test('radio button', async ({ page }) => {
        const usingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })

        //我们用locator断言
        // await usingTheGridForm.getByLabel('Option 1').check({ force: true })
        await usingTheGridForm.getByRole('radio', { name: "Option 1" }).check({ force: true })
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 1" })).toBeChecked()

        //测试第二个radio button
        await usingTheGridForm.getByRole('radio', { name: "Option 2" }).check({ force: true })
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 2" })).toBeChecked()

        //检查 Option 1 是否自动取消选中
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 1" })).not.toBeChecked()
    })

    test('checkboxes', async ({ page }) => {
        const usingBasicForm = page.locator('nb-card', { hasText: "Basic form" })
        //先勾选
        await usingBasicForm.getByRole('checkbox', { name: "Check me out" }).check({ force: true })
        //检查勾选
        await expect(usingBasicForm.getByRole('checkbox', { name: "Check me out" })).toBeChecked()
        //取消勾选
        await usingBasicForm.getByRole('checkbox', { name: "Check me out" }).uncheck({ force: true })
        //检查取消勾选
        await expect(usingBasicForm.getByRole('checkbox', { name: "Check me out" })).not.toBeChecked()
    })

    test('list and dropdowns', async ({ page }) => {
        const usingDropdownMenu = page.locator('ngx-header nb-select')
        await usingDropdownMenu.click()

        page.getByRole('list')
        page.getByRole('listitem')

        const optionList = page.locator('nb-option-list nb-option')
        await expect(optionList).toHaveText(["Light", "Dark", "Cosmic", "Corporate"])
        //这里测试一下主题色
        await optionList.filter({ hasText: "Dark" }).click()

        const header = page.locator('nb-layout-header')
        await expect(header).toHaveCSS('background-color', 'rgb(34, 43, 69)')

        const colors: Record<string, string> = { //这里因为我有自己有严格模式，要加一个Record<string, string>，不然后面会报错
            "Light": "rgb(255, 255, 255)",
            "Dark": "rgb(34, 43, 69)",
            "Cosmic": "rgb(50, 50, 89)",
            "Corporate": "rgb(255, 255, 255)"
        }

        await usingDropdownMenu.click()
        for (const color in colors) {
            await optionList.filter({ hasText: color }).click()
            await expect(header).toHaveCSS('background-color', colors[color])
            await usingDropdownMenu.click()
        }
    })
})

test('dialog box', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    page.on('dialog', dialog => {
        expect(dialog.message()).toEqual('Are you sure you want to delete?')
        dialog.accept()
    })
    await page.getByRole('table').locator('tr', { hasText: "mdo@gmail.com" }).locator('.nb-trash').click()
    await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com')
})