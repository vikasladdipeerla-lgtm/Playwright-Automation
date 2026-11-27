const { test } = require('@playwright/test');

const LoginPage = require('../pages/Login');
const WabaPage = require('../pages/wabadevsapl');
// const WabaPage = require('../pages/wabaPPD');
const data = require('../utils/testdata');

// const data = require('../utils/testppddata');

test.describe('WABA SSO Test', () => {

    test('Create Campaign', async ({ page }) => {

        const loginPage = new LoginPage(page)
        const Wabadev = new WabaPage(page)
               
        //LOGIN
        await loginPage.goto("https://smartvault.dev.cpaasiq.com/");
         console.log('successfully launched browser')
        await loginPage.login(data.Wabadev.username,data.Wabadev.password);
        console.log('refreshed the page');
        await page.waitForTimeout(5000);
         await page.reload({ waitUntil: 'networkidle' });
        

        // OPEN CORRECT ACCOUNT
        await Wabadev.openAccount('Retl0024-UW-testk16');
        console.log('wallet is selected');

        // NAVIGATE INSIDE WABA
        await Wabadev.navigateToWaba();
          
 // PPD LOGIN
        // await loginPage.gotoppd();
        // await loginPage.login(data.Wabappd.username,data.Wabappd.password);
        

        // // OPEN CORRECT ACCOUNT
        // await WabaPPD.openAccount('ACL1120-UW-354');

        // // NAVIGATE INSIDE WABA
        // await WabaPPD.navigateToWaba();

        
      
    });

});
