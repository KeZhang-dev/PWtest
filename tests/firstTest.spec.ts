import { test } from '@playwright/test'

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
    })

    //这是测试用例写法
    //记住async和await是必须的，因为我们需要等待页面加载和元素交互完成。
    test('the first test', async ({ page }) => {
        await page.getByText('Form Layouts').click()
    })

    test('navigate to datepicker page', async ({ page }) => {
        await page.getByText('Datepicker').click()
    })
})




//eg.suite02
test.describe('suite02', () => {
    //hooks
    //因为每个测试用例都需要访问同一个页面，所以我们可以使用beforeEach hook来在每个测试用例之前执行一些操作，比如访问页面和点击某些元素。
    test.beforeEach(async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
    })

    //这是测试用例写法
    //记住async和await是必须的，因为我们需要等待页面加载和元素交互完成。
    test('the first test', async ({ page }) => {
        await page.getByText('Dialog').click()
    })

    test('navigate to datepicker page', async ({ page }) => {
        await page.getByText('Window').click()
    })
})