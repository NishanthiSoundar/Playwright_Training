//Run "npm install xlsx" to install the xlsx file
import { test, expect } from '@playwright/test';
import { CommonFunction } from './CommonFunction';

test.describe('WebOrder All Test Scenario calling BaseClass', () => {
  let commonfun;
  let records;
  let page;
  commonfun = new CommonFunction();
  commonfun.ReadExcelFile('./tests/Test_Data/TestAllScenarios.xlsx', 0).then((data) => {
    records = data;
  })
  //Page can be directly used in test not in hooks, in hooks we can use browser and assign new page to page
  test.beforeAll(async ({ browser }) => {

    page = await browser.newPage();
    //page = await commonfun.launchBrowserAndPage(browser);
    await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx');
  })

  test('WebOrder App', async () => {
    for (const record of records) {
     await page.locator('#ctl00_MainContent_username').fill(record.uname);
   await page.locator('#ctl00_MainContent_password').fill(record.pass);
   await page.locator('#ctl00_MainContent_login_button').click();
      //Check condition whether Valid or Invalid
      if ('List of All Orders' == record.Exp_Result) {

        await expect(page.locator("div[class='content'] h2")).toContainText(record.Exp_Result)
        await page.click('text=Logout');
        await page.waitForLoadState(); // The promise resolves after 'load' event.

      } 
      else
      {

      await expect(page.locator("span[id='ctl00_MainContent_status']")).toHaveText(record.Exp_Result)

      }

    }
  })

})