const { expect } = require('@playwright/test');

class WabaPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.accountCard = (name) =>
            page.locator('.card.wallet-card')
                .filter({ hasText: name });

        this.openBtn = (card) =>
            card.getByRole('button', { name: 'Open' });

        this.servicesMenu =
            page.locator('[class="bi nav_icon bi-layers"]');

        this.viewDetailsBtn =
            page.getByRole('button', { name: 'View Details' }).nth(0);

        this.createtemplates = '[mattooltip="Create new template"]';
        this.createcamp = '[class="guides"]';
        this.campaignname = '[id="campaignName"]';
        this.wabaNumber = '[id="wabaNumber"]';
        this.template_category = '[id="templateCategory"]';
        this.choosetemplate = '[id="chooseTemplate"]';
        this.selecttemplate = '[class="ng-dropdown-panel-items scroll-host"]';
        this.btnclick = '[id="mat-tab-group-1-label-2"]';
        this.urlfromcolumn = '[id="mat-radio-5-input"]';
        this.sso = '[mattooltip="SSO redirection"]';
        this.file = 'input[type="file"][accept=".csv"]';
        this.proceed = '[class="btn btn-primary flex-fill"]';
        this.header = '[placeholder="Select Header"]';
        this.mobile = '[class="ng-option ng-option-marked"]';
        this.selectheader = '[appendto=".csv-select"]';
        this.temp = '[class="ng-option ng-option-selected ng-option-marked"]';
        this.copycode = '[ng-reflect-ng-item-label="CopyCode"]';
        this.send = '[class="btn btn-gradient"]';
        this.runcamp = '[class="btn btn-gradient mt-5 w-50"]';

        this.campverification = (campaignName) =>
            `[ng-reflect-message="${campaignName}"]`;

        this.headerDropdown = '[id="mat-tab-group-1-label-0"]';

        // Both WABA numbers
        this.wabaNumbers = [
            'WABA no. - 919915726056 WABA id - 1954162265542413',
            'WABA no. - 919912341572 WABA id - 1538467263932840'
        ];

        this.campaignName = null;
        this.popup = null;
    }

    // =====================================================
    // STEP 1: OPEN WABA SERVICE ACCOUNT
    // =====================================================

    async openAccount(accountName) {
        const card = this.accountCard(accountName);

        console.log(`Opening account: ${accountName}`);

        await this.openBtn(card).click();
    }

    // =====================================================
    // STEP 2: CREATE AND RUN ONE CAMPAIGN
    // =====================================================

    async createAndRunCampaign(templateType, wabaNumber) {
        console.log(
            `Starting ${templateType} campaign for ${wabaNumber}`
        );

        // Generate unique campaign name
        this.campaignName =
            `vikas_${templateType}_${Date.now()}`;

        // -------------------------------------------------
        // Setup Campaign
        // -------------------------------------------------

        await this.popup
            .getByRole('button', { name: 'Setup Campaign' })
            .click();

        // -------------------------------------------------
        // Campaign Name
        // -------------------------------------------------

        await this.popup
            .locator(this.campaignname)
            .fill(this.campaignName);

        // -------------------------------------------------
        // Select WABA Number
        // -------------------------------------------------

        await this.popup
            .locator(this.wabaNumber)
            .click();

        await this.popup
            .getByText(wabaNumber, { exact: true })
            .click();

        console.log(`Selected WABA: ${wabaNumber}`);

        // -------------------------------------------------
        // Select Template Category
        // Marketing / Utility
        // -------------------------------------------------

        await this.popup
            .locator(this.template_category)
            .click();

        await this.popup
            .getByText(templateType, { exact: true })
            .click();

        console.log(`Selected category: ${templateType}`);

        // -------------------------------------------------
        // Choose Template
        // -------------------------------------------------

        await this.popup
            .locator(this.choosetemplate)
            .click();

        await this.popup
            .locator('.ng-option')
            .nth(0)
            .click();

        // -------------------------------------------------
        // Import Recipients
        // -------------------------------------------------

        await this.popup
            .getByText('Import Recipients', { exact: true })
            .click();

        await this.popup
            .locator(this.file)
            .setInputFiles('testdata/Copyoffer.csv');

        await this.popup
            .locator(this.proceed)
            .click();

        // -------------------------------------------------
        // Select Mobile Number Header
        // -------------------------------------------------

        await this.popup
            .locator(this.header)
            .click();

        await this.popup
            .locator(this.mobile)
            .click();

        // -------------------------------------------------
        // Continue
        // -------------------------------------------------

        await this.popup
            .getByText('Click to continue', { exact: true })
            .click();

        // -------------------------------------------------
        // Select Var1
        // -------------------------------------------------

        await this.popup
            .locator(
                '[ng-reflect-items="Var1,Var2,Var3,Var4,CopyCode"]'
            )
            .nth(0)
            .click();

        await this.popup
            .locator('[ng-reflect-ng-item-label="Var1"]')
            .click();

        // -------------------------------------------------
        // Select Var2
        // -------------------------------------------------

        await this.popup
            .locator(
                '[ng-reflect-items="Var1,Var2,Var3,Var4,CopyCode"]'
            )
            .nth(1)
            .click();

        await this.popup
            .locator('[ng-reflect-ng-item-label="Var2"]')
            .click();

        // -------------------------------------------------
        // Optional: Select CopyCode for Marketing
        // Uncomment if required by your Marketing template
        // -------------------------------------------------

        /*
        if (templateType === 'Marketing') {
            await this.popup
                .locator(
                    '[ng-reflect-items="Var1,Var2,Var3,Var4,CopyCode"]'
                )
                .nth(2)
                .click();

            await this.popup
                .locator('[ng-reflect-ng-item-label="CopyCode"]')
                .click();
        }
        */

        // -------------------------------------------------
        // Send
        // -------------------------------------------------

        await this.popup
            .locator(this.send)
            .click();

        // -------------------------------------------------
        // Run Campaign
        // -------------------------------------------------

        await this.popup
            .locator(this.runcamp)
            .click();

        // -------------------------------------------------
        // Verify Campaign
        // -------------------------------------------------

        await expect(
            this.popup.getByText(this.campaignName, {
                exact: true
            }).first()
        ).toBeVisible({ timeout: 30000 });

        console.log(
            `${templateType} campaign completed successfully. ` +
            `WABA: ${wabaNumber}. ` +
            `Campaign: ${this.campaignName}`
        );
    }

    // =====================================================
    // STEP 3: NAVIGATE TO WABA AND RUN ALL CAMPAIGNS
    // =====================================================

    async navigateToWaba(menuName) {
        // Open Services
        await this.servicesMenu.click();

        // View Details
        await this.viewDetailsBtn.click();

        // -------------------------------------------------
        // Open SSO Popup
        // -------------------------------------------------

        const popupPromise =
            this.page.waitForEvent('popup');

        await this.page
            .locator(this.sso)
            .click();

        this.popup = await popupPromise;

        await this.popup.waitForLoadState('domcontentloaded');

        // -------------------------------------------------
        // Navigate to Templates
        // -------------------------------------------------

        await this.popup
            .getByText('Templates', { exact: true })
            .click();

        // -------------------------------------------------
        // Navigate to Campaign
        // -------------------------------------------------

        await this.popup
            .getByText('Campaign', { exact: true })
            .click();

        // -------------------------------------------------
        // Create campaigns for both WABA numbers
        // -------------------------------------------------

        for (const wabaNumber of this.wabaNumbers) {
            console.log(
                `\nProcessing WABA: ${wabaNumber}`
            );

            // Marketing Campaign
            await this.createAndRunCampaign(
                'Marketing',
                wabaNumber
            );

            // Utility Campaign
            await this.createAndRunCampaign(
                'Utility',
                wabaNumber
            );
        }

        console.log(
            'All Marketing and Utility campaigns completed ' +
            'for both WABA numbers.'
        );
    }
}

module.exports = WabaPage;