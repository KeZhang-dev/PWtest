import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('http://uitestingplayground.com/ajax')
    await page.getByText('Button Triggering AJAX Request').click()
})

test('auto waiting', async ({ page }) => {
    const successButton = page.locator('.bg-success') //这个locator是用来定位页面上class为bg-success的元素，也就是那个按钮。

    await successButton.waitFor({ state: 'attached' }) //然后用waitFor方法来等待这个按钮被添加到DOM中，也就是等待它出现。

    const text = await successButton.allTextContents() //然后用allTextContents方法来获取这个按钮的文本内容，这个方法会返回一个数组，里面包含了所有匹配的元素的文本内容。

    expect(text).toContain('Data loaded with AJAX get request.') //这时候检查数组里面有没有想要的文本内容，如果有就说明按钮已经出现了，测试通过。

    await expect(successButton).toHaveText('Data loaded with AJAX get request.') //然后断言按钮内容和预期是否一样，一样就说明按钮已经出现了，测试通过。
})

test('timeout', async ({ page }) => {
    const successButton = page.locator('.bg-success') //这个locator是用来定位页面上class为bg-success的元素，也就是那个按钮。

    await expect(successButton).toHaveText('Data loaded with AJAX get request.', { timeout: 20000 }) //断言这里加了一个timeout参数，表示最多等待10秒，如果10秒内按钮没有出现就会报错，测试失败。
})

test('alternative waits', async ({ page }) => {
    const successButton = page.locator('.bg-success')
    await page.waitForSelector('.bg-success') //waitForSelector就是用来等待页面上某个元素，这个用法不优先推荐
    const text = await successButton.allTextContents()
    await expect(successButton).toHaveText('Data loaded with AJAX get request.')
})


test('timeouts', async ({ page }) => {
    const successButton = page.locator('.bg-success')
    await successButton.click()
})