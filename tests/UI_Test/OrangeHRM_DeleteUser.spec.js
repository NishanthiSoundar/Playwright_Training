import { test, expect } from '@playwright/test';

test('DeleteUserOnOrangeHrmPage', async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveTitle('OrangeHRM');
    await page.getByPlaceholder("Username").fill("Admin")
    await page.getByPlaceholder("Password").fill("admin123")
    await page.getByRole('button', { name: 'Login'}).click()
    await expect(page.locator("//h6[text()='Dashboard']")).toHaveText('Dashboard')
    // await expect(page.getByRole('heading')).toContainText('Dashboard');
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible();
    await page.getByRole('link', { name: 'Admin' }).click();
    await expect(page.getByRole('banner')).toContainText('User Management');
    await page.getByRole('button', { name: ' Add' }).click();
    await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
    await page.getByRole('listbox').getByText('Admin').click();
    // await page.getByRole('textbox', { name: 'Type for hints...' }).click();
    // await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Ravi ');
    // await page.getByText('Ravi M B').click();
    await page.locator('[placeholder="Type for hints..."]').click();
    await page.locator('[placeholder="Type for hints..."]').fill('A');
    await page.waitForTimeout(3000)

//  Using index concept
//   await page.locator('div.oxd-autocomplete-option').nth(0).click();
// using keyboard operation
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();
    await page.getByRole('option', { name: 'Enabled' }).click();
    await page.getByRole('textbox').nth(2).click();
    const dt =new Date;
    const time = dt.getUTCMinutes(); 
    const userName = 'NishanthiDel' + Math.random() * 1000000;
    await page.getByRole('textbox').nth(2).fill(userName);
    await page.getByRole('textbox').nth(3).click();
    await page.waitForTimeout(3000)
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('Nisha@123');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(4).fill('Nisha@123');
    await page.getByRole('button', { name: 'Save' }).click();
    //page.locator('div').filter({ hasText: userName }).first();
    await page.waitForSelector('div.oxd-table-body');
    await expect(page.locator('div.oxd-table-body')).toContainText(userName);
    
    //Delete user operation
   await page.locator("//div[@class='oxd-table-cell oxd-padding-cell']/div[normalize-space()='"+userName+"']//../following-sibling::div//button//i[@class='oxd-icon bi-trash']").click();
    await page.waitForTimeout(3000);
    //await page.getByRole('button', { name: '' }).nth(2).click();
    await expect(page.locator('html').getByRole('document')).toContainText('Are you Sure?');
    await expect(page.locator('html').getByRole('document')).toContainText('The selected record will be permanently deleted. Are you sure you want to continue?');
    await expect(page.getByRole('button', { name: 'No, Cancel' })).toBeVisible();
    await expect(page.getByRole('button', { name: ' Yes, Delete' })).toBeVisible();
    await page.getByRole('button', { name: ' Yes, Delete' }).click();
    await page.waitForSelector('div.oxd-table-body');
    await page.waitForTimeout(10000);
    await expect(page.locator('div.oxd-table-body')).not.toContainText(userName);
});