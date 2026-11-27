const { expect } = require('@playwright/test');

class WabaPage {
    constructor(page) {
        this.page = page;
        this.popup = null;
        this.campaignName = null;

        // ACCOUNT
        this.accountCard = (name) =>
            page.locator('.card.wallet-card').filter({ hasText: name });

        this.openBtn = (card) =>
            card.getByRole('button', { name: 'Open' });

        // SERVICES / WABA
        this.servicesMenu = page.locator(
            '[class="bi nav_icon bi-layers"]'
        );

        this.viewDetailsBtn = page
            .getByRole('button', { name: 'View Details' })
            .nth(0);

        // SSO
        this.sso = '[mattooltip="SSO redirection"]';

        // TEMPLATE CREATION
        this.templatebtn =
            '[class="nav_icon bi bi-file-richtext-fill"]';

        this.createtemplates =
            '[class="mat-mdc-tooltip-trigger btn btn-primary"]';

        this.templatename = '[ng-reflect-name="tempName"]';
        this.language = '[ng-reflect-name="tempLanguage"]';

        this.selectlanguage =
            '[ng-reflect-ng-item-label="English"]';

        this.selectWabaNumber = '#templateWabaNumber';

        // CATEGORY
        this.category = '[id="templateCategory"]';

        this.selectcategory = (category) =>
            `[ng-reflect-ng-item-label="${category}"]`;

        // SUBCATEGORY
        this.subcategory =
            '[ng-reflect-name="tempSubCategory"]';

        this.selectsubcategory1 =
            '[ng-reflect-ng-item-label="Default"]';

        this.selectsubcategory2 =
            '[ng-reflect-ng-item-label="Carousel"]';

        // HEADER
        this.header = '[id="mat-mdc-slide-toggle-2-button"]';
        this.headerType = '[id="templateType"]';

        this.selectheader =
            '[ng-reflect-ng-item-label="Document"]';

        this.uploadmedia = '[class="upload_image"]';

        // BODY
        this.body = '[class="ql-editor ql-blank"]';

        this.variablename =
            '[ng-reflect-name="variableName"]';
            this.buttonslide='[id="mat-mdc-slide-toggle-1-button"]';

        // BUTTONS
        this.buttons =
            '[ng-reflect-name="tempButtonsTypes"]'; 

        this.selectbtn =
            '[class="d-flex flex-column lh-sm"]';

        this.addbtn =
            '[class="mat-mdc-tooltip-trigger btn btn-outline-primary"]';

        this.quickreplytext = '[id="btnText0"]';

        // PHONE NUMBER
        this.phonenumbertext = '[id="buttonText1"]';
        this.countrydropdown = '[id="contactno1"]';

        this.selectcountry =
            '[class="ng-dropdown-panel-items scroll-host"]';

        this.enterphonenumber = '[id="phoneNumber1"]';

        // WEBSITE
        this.website = '[id="buttonText2"]';
        this.urltype = '[id="urlType2"]';
        this.static = '[ng-reflect-ng-item-label="Static"]';
        this.url = '[id="websiteUrl2"]';
        this.Dynamic = '[ng-reflect-ng-item-label="Dynamic"]';
        this.Durl = '[ng-reflect-name="urlvariable"]';

        // OFFER CODE
        this.offercode = '[id="offer_code3"]';

        // APPROVAL
        this.sendforapproval = '[class="btn btn-gradient"]';

        // WABA OPTIONS
        this.wabaOptions = {
            '919915726056':
                'WABA no. - 919915726056 WABA id - 1954162265542413',

            '919912341572':
                'WABA no. - 919912341572 WABA id - 1538467263932840'
        };
    }

    // =========================================================
    // STEP 1: OPEN ACCOUNT
    // =========================================================

    async openAccount(accountName) {
        const card = this.accountCard(accountName);
        await this.openBtn(card).click();
    }

    // =========================================================
    // STEP 2: NAVIGATE TO WABA
    // =========================================================

    async navigateToWaba() {
        await this.servicesMenu.click();
        await this.viewDetailsBtn.click();

        const popupPromise = this.page.waitForEvent('popup');

        await this.page.locator(this.sso).click();

        this.popup = await popupPromise;

        await this.popup.waitForLoadState('domcontentloaded');

        console.log('WABA popup opened.');
    }

    // =========================================================
    // STEP 3: CREATE ONE TEMPLATE
    // =========================================================

    async createAndRunCampaign(category = 'Marketing', wabaNumber) {
        if (!this.popup || this.popup.isClosed()) {
            throw new Error('WABA popup is not open.');
        }

        if (!['Marketing', 'Utility'].includes(category)) {
            throw new Error(`Invalid category: ${category}`);
        }

        if (!this.wabaOptions[wabaNumber]) {
            throw new Error(`Invalid WABA number: ${wabaNumber}`);
        }

        console.log(
            `Creating ${category} template for WABA ${wabaNumber}`
        );

        // Open template section
        await this.popup.locator(this.templatebtn).click();

        // Unique template name
        this.campaignName =
            `vikas_${category.toLowerCase()}_${wabaNumber}_${Date.now()}`;

        console.log(`Template name: ${this.campaignName}`);

        // Create new template
        await this.popup.locator(this.createtemplates).click();

        // Template name
        await this.popup
            .locator(this.templatename)
            .fill(this.campaignName);

        // Language
        await this.popup.locator(this.language).click();
        await this.popup.locator(this.selectlanguage).click();

        // Select exactly one WABA number
        await this.popup.locator(this.selectWabaNumber).click();

        await this.popup
            .getByText(this.wabaOptions[wabaNumber], { exact: true })
            .click();

        // Category
        await this.popup.locator(this.category).click();

        await this.popup
            .locator(this.selectcategory(category))
            .click();

        // Marketing subcategory only
        if (category === 'Marketing') {
            await this.popup.locator(this.subcategory).click();

            await this.popup
                .locator(this.selectsubcategory1)
                .click();
        }

        // Header: enable header and choose Document
        await this.popup.locator(this.header).click();

        await this.popup.locator(this.headerType).click();

        await this.popup.locator(this.selectheader).click();

        // Upload PDF
        await this.popup
            .locator('input[type="file"]')
            .setInputFiles('testdata/PDF file.pdf');

        // Body
        const bodyText = `Hi {{1}}, Introducing [Product/Service Name] — designed to make [customer problem] easier, faster, {{2}} and more effective.
Why choose us?
Quality you can trust
Solutions tailored to your needs
Affordable pricing and reliable support
`;

        await this.popup.locator(this.body).fill(bodyText);

        // Variables
        const variables = this.popup.locator(this.variablename);

        await variables.nth(0).fill('var1');
        await variables.nth(1).fill('var2');

        // Buttons
        await this.popup.locator(this.buttonslide).click();
       

        await this.popup.locator(this.buttons).click();

        await this.popup.getByText('Quick Reply').click();

        await this.popup.locator(this.addbtn).click();

        await this.popup.locator(this.quickreplytext).fill('Submit');

        // Send for approval
        await this.popup.locator(this.sendforapproval).click();

        console.log(
            `${category} template submitted for WABA ${wabaNumber}: ` +
            this.campaignName
        );

        return this.campaignName;
    }

    // =========================================================
    // STEP 4: CREATE FOUR TEMPLATES
    // =========================================================

    async createFourTemplates() {
        const wabaNumbers = [
            '919915726056',
            '919912341572'
        ];

        const categories = [
            'Marketing',
            'Utility'
        ];

        const createdTemplates = [];

        for (const wabaNumber of wabaNumbers) {
            for (const category of categories) {
                const templateName = await this.createAndRunCampaign(
                    category,
                    wabaNumber
                );

                createdTemplates.push({
                    wabaNumber,
                    category,
                    templateName
                });

                // Wait for the submission response before proceeding.
                // Adjust this confirmation selector to match your app.
                await this.popup.waitForLoadState('domcontentloaded')
                    .catch(() => {});
            }
        }

        console.log('Template creation sequence completed:');
        console.table(createdTemplates);

        return createdTemplates;
    }
}

module.exports = WabaPage;