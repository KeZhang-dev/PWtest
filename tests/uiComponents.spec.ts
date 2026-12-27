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
})