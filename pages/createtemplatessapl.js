
const { expect } = require('@playwright/test');

class WabaPage {
    constructor(page) {
        this.page = page;
        this.popup = null;
        this.campaignName = null;

        // =====================================================
        // ACCOUNT
        // =====================================================

        this.accountCard = (name) =>
            page.locator('.card.wallet-card').filter({ hasText: name });

        this.openBtn = (card) =>
            card.getByRole('button', { name: 'Open' });

        // =====================================================
        // SERVICES / WABA
        // =====================================================

        this.servicesMenu = page.locator(
            '[class="bi nav_icon bi-layers"]'
        );

        this.viewDetailsBtn = page
            .getByRole('button', { name: 'View Details' })
            .nth(0);

        // SSO
        this.sso = '[mattooltip="SSO redirection"]';

        // =====================================================
        // TEMPLATE CREATION
        // =====================================================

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
        this.header = '[ng-reflect-name="enabletempHeader"]';
        this.headerType = '[id="templateType"]';

        this.selectheader =
            '[ng-reflect-ng-item-label="Document"]';

        this.uploadmedia = '[class="upload_image"]';

        // BODY
        this.body = '[class="ql-editor ql-blank"]';

        this.variablename =
            '[ng-reflect-name="variableName"]';

        // BUTTON SLIDE
        this.buttonslide =
            '[ng-reflect-name="enabletempButtons"]';

        // BUTTONS
        this.buttons =
            '[ng-reflect-name="tempButtonsTypes"]';

        this.selectbtn =
            '[class="d-flex flex-column lh-sm"]';

        this.addbtn =
            '[class="mat-mdc-tooltip-trigger btn btn-outline-primary"]';

        this.quickreplytext = '[id="btnText0"]';

        // APPROVAL
        this.sendforapproval = '[class="btn btn-gradient"]';

        // =====================================================
        // WABA OPTIONS
        // =====================================================

        this.wabaOptions = {
            '919915726056':
                'WABA no. - 919915726056 WABA id - 1954162265542413'
        };

        // =====================================================
        // MARKETING AND UTILITY CONTENT
        // =====================================================

        this.templateContent = {

            Marketing: {
                body: `Hi {{1}},

Introducing [Product/Service Name] — designed to make [customer problem] easier, faster, {{2}} and more effective.

Why choose us?

Quality you can trust
Solutions tailored to your needs
Affordable pricing and reliable support

Contact us today to know more!`,

                variables: ['var1', 'var2'],

                buttonText: 'Explore Now'
            },

            Utility: {
                body: `Hi {{1}},

Your request {{2}} has been successfully processed.

Thank you for choosing our service.

If you have any questions, please contact our support team.`,

                variables: ['var1', 'var2'],

                buttonText: 'View Details'
            }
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

    async createAndRunCampaign(
        category = 'Marketing',
        wabaNumber
    ) {

        if (!this.popup || this.popup.isClosed()) {
            throw new Error('WABA popup is not open.');
        }

        if (!['Marketing', 'Utility'].includes(category)) {
            throw new Error(`Invalid category: ${category}`);
        }

        if (!this.wabaOptions[wabaNumber]) {
            throw new Error(`Invalid WABA number: ${wabaNumber}`);
        }

        const content = this.templateContent[category];

        if (!content) {
            throw new Error(
                `Content not configured for ${category}`
            );
        }

        console.log(
            `Creating ${category} template for WABA ${wabaNumber}`
        );

        // =====================================================
        // OPEN TEMPLATE SECTION
        // =====================================================

        await this.popup.locator(this.templatebtn).click();

        // UNIQUE TEMPLATE NAME
        this.campaignName =
            `vikas_${category.toLowerCase()}_${wabaNumber}_${Date.now()}`;

        console.log(`Template name: ${this.campaignName}`);

        // CREATE TEMPLATE
        await this.popup.locator(this.createtemplates).click();

        // =====================================================
        // TEMPLATE NAME
        // =====================================================

        await this.popup
            .locator(this.templatename)
            .fill(this.campaignName);

        // =====================================================
        // LANGUAGE
        // =====================================================

        await this.popup.locator(this.language).click();

        await this.popup.locator(this.selectlanguage).click();

        // =====================================================
        // SELECT WABA NUMBER
        // =====================================================

        await this.popup.locator(this.selectWabaNumber).click();

        await this.popup
            .getByText(
                this.wabaOptions[wabaNumber],
                { exact: true }
            )
            .click();

        // =====================================================
        // CATEGORY
        // =====================================================

        await this.popup.locator(this.category).click();

        await this.popup
            .locator(this.selectcategory(category))
            .click();

        // =====================================================
        // SUBCATEGORY - MARKETING ONLY
        // =====================================================

        if (category === 'Marketing') {

            await this.popup.locator(this.subcategory).click();

            await this.popup
                .locator(this.selectsubcategory1)
                .click();
        }

        // =====================================================
        // HEADER
        // =====================================================

        await this.popup.locator(this.header).click();

        await this.popup.locator(this.headerType).click();

        await this.popup.locator(this.selectheader).click();

        // =====================================================
        // UPLOAD PDF
        // =====================================================

        await this.popup
            .locator('input[type="file"]')
            .setInputFiles('testdata/PDF file.pdf');

        // =====================================================
        // BODY - CATEGORY SPECIFIC CONTENT
        // =====================================================

        await this.popup
            .locator(this.body)
            .fill(content.body);

        console.log(`${category} body content added.`);

        // =====================================================
        // VARIABLES - var1 AND var2
        // =====================================================

        const variables =
            this.popup.locator(this.variablename);

        await variables.nth(0).fill('var1');

        await variables.nth(1).fill('var2');

        console.log(`${category} variables added: var1, var2`);

        // =====================================================
        // ENABLE BUTTONS
        // =====================================================

        await this.popup.locator(this.buttonslide).click();

        // SELECT BUTTON TYPE
        await this.popup.locator(this.buttons).click();

        await this.popup.getByText('Quick Reply').click();

        // ADD BUTTON
        await this.popup.locator(this.addbtn).click();

        // CATEGORY SPECIFIC BUTTON TEXT
        await this.popup
            .locator(this.quickreplytext)
            .fill(content.buttonText);

        console.log(
            `${category} button added: ${content.buttonText}`
        );

        // =====================================================
        // SEND FOR APPROVAL
        // =====================================================

        await this.popup.locator(this.sendforapproval).click();

        console.log(
            `${category} template submitted for WABA ${wabaNumber}: ` +
            this.campaignName
        );

        return this.campaignName;
    }

    // =========================================================
    // STEP 4: CREATE MARKETING AND UTILITY TEMPLATES
    // =========================================================

    async createFourTemplates() {

        const wabaNumbers = [
            '919915726056'
        ];

        const categories = [
            'Marketing',
            'Utility'
        ];

        const createdTemplates = [];

        for (const wabaNumber of wabaNumbers) {

            for (const category of categories) {

                const templateName =
                    await this.createAndRunCampaign(
                        category,
                        wabaNumber
                    );

                createdTemplates.push({
                    wabaNumber,
                    category,
                    templateName
                });

                // Wait for the next page state.
                // Use an actual success locator for reliable
                // confirmation before creating the next template.

                await this.popup.waitForLoadState(
                    'domcontentloaded'
                ).catch(() => {});
            }
        }

        console.log('Template creation sequence completed:');

        console.table(createdTemplates);

        return createdTemplates;
    }
}

module.exports = WabaPage;
