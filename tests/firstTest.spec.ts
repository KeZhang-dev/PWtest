import { test, expect } from '@playwright/test'

//hooks
test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/')
})

//这个test.describe一般是写一个套件，然后里面写多个测试用例或者一些前置条件，就是打包成一个套件。
//增加可读性和可维护性。比如我们可以把所有的表单相关的测试用例放在一个套件里，所有的日期选择器相关的测试用例放在另一个套件里。
test.describe('suite01', () => {
    //hooks
    //因为每个测试用例都需要访问同一个页面，所以我们可以使用beforeEach hook来在每个测试用例之前执行一些操作，比如访问页面和点击某些元素。
    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    //这是测试用例写法
    //记住async和await是必须的，因为我们需要等待页面加载和元素交互完成。
    test('the first test', async ({ page }) => {
        await page.getByText('Form Layouts').click()
    })

    test('navigate to datepicker page', async ({ page }) => {
        await page.getByText('Datepicker').click()
    })

    test('Reusing the locators', async ({ page }) => {

        //我在这里把nb-card这个组件的locator提取出来了，这样可以避免重复写代码，提高可读性和可维护性。
        const basicForm = page.locator('nb-card').filter({ hasText: 'Basic form' })
        const emailInput = basicForm.getByRole('textbox', { name: 'Email' })

        await emailInput //这里可以直接用
            .fill('test@example.com')

        await basicForm
            .getByRole('textbox', { name: 'Password' })
            .fill('welcome123')

        await basicForm
            .locator('nb-checkbox')
            .click()

        await basicForm
            .getByRole('button')
            .click()

        await expect(emailInput).toHaveValue('test@example.com')
    })

    test('extracting values', async ({ page }) => {
        const basicForm = page.locator('nb-card').filter({ hasText: 'Basic form' })
        const buttonText = await basicForm.locator('button').textContent()
        expect(buttonText).toEqual('Submit')

        //这个用法是GPT给的更简洁和用的最多的写法，直接用toHaveText来断言按钮的文本内容。
        // await expect(
        //     advancedForm.locator('button')
        // ).toHaveText('Submit');
    })

    //所有的文本内容提取出来，然后断言里面包含Option 1这个文本内容。
    test('extracting all text values', async ({ page }) => {
        const basicForm = page.locator('nb-card').filter({ hasText: 'Basic form' })
        const allRadioButtonsLabels = await page.locator('nb-radio').allTextContents()
        expect(allRadioButtonsLabels).toContain('Option 1')

        const emailInput = basicForm.getByRole('textbox', { name: 'Email' })
        await emailInput.fill('test@example.com')
        const emailInputValue = await emailInput.inputValue()
        expect(emailInputValue).toEqual('test@example.com')
    })

    //assertion有2种，general assertions和 locator assertions。
    //general assertions是直接对值进行断言，比如expect(value).toEqual(expectedValue)。
    //locator assertions是对页面元素进行断言，比如expect(locator).toHaveText(expectedText)。
    //locator assertions要比general assertions更好，因为它们会自动等待元素的状态变化，比如文本内容的变化或者元素的可见性。
    test('assertions', async ({ page }) => {
        const basicFormButton = page.locator('nb-card').filter({ hasText: 'Basic form' }).locator('button')

        //general assertions
        const text = await basicFormButton.textContent()
        expect(text).toEqual('Submit')

        //locator assertions
        await expect(basicFormButton).toHaveText('Submit')

        //这里补充一个soft assertion，假如前面的断言失败了，后面的断言还是会继续执行，而不会中断整个测试用例。
        await expect.soft(basicFormButton).toHaveText('Submit9')
        await basicFormButton.click()
    })
})