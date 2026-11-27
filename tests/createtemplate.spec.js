const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/Login');
const WabaPage = require('../pages/createtemplatessapl');
const data = require('../utils/testdata');

test.describe('WABA SSO Test', () => {

    test('Create Marketing and Utility Templates for Both WABA Numbers', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const Wabadev = new WabaPage(page);

        // =====================================================
        // LOGIN
        // =====================================================
       await loginPage.goto("https://smartvault.dev.cpaasiq.com/");
         console.log('successfully launched browser')
        await loginPage.login(data.Wabadev.username,data.Wabadev.password);
        console.log('refreshed the page');
        await page.waitForTimeout(1000);
         await page.reload({ waitUntil: 'networkidle' });

        // =====================================================
        // OPEN CORRECT ACCOUNT
        // =====================================================

        await Wabadev.openAccount(
            'Retl0024-UW-testk16'
        );

        // =====================================================
        // NAVIGATE INSIDE WABA
        // =====================================================

        await Wabadev.navigateToWaba();

        // =====================================================
        // CREATE FOUR TEMPLATES
        // =====================================================

        console.log(
            '========== CREATING FOUR TEMPLATES =========='
        );

        const results = await Wabadev.createFourTemplates();

        // =====================================================
        // VALIDATE RESULTS
        // =====================================================

        expect(results).toHaveLength(2);

        console.log(
            '========== TEMPLATE SUBMISSIONS COMPLETED =========='
        );

        console.table(results);
    });

});