const { test, expect } = require('@playwright/test');

// --- TEST DATA ARRAY ---
// I have mapped your inputs to the correct IDs and Categories
const testData = [
    // 24 Positive Functional Scenarios
    { id: 'Pos_Fun_001', input: 'mama kade yanavaa.', category: 'Daily language usage | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_002', input: 'mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee.', category: 'Daily language usage | Compound sentence | M | Accuracy validation' },
    { id: 'Pos_Fun_003', input: 'oya enavaanam mama balan innavaa.', category: 'Daily language usage | Complex sentence | M | Accuracy validation' },
    { id: 'Pos_Fun_004', input: 'oyaata kohomadha?', category: 'Greeting / request / response | Interrogative (question) | S | Accuracy validation' },
    { id: 'Pos_Fun_005', input: 'vahaama enna.', category: 'Greeting / request / response | Imperative (command) | S | Accuracy validation' },
    { id: 'Pos_Fun_006', input: 'mama iyee gedhara giyaa.', category: 'Daily language usage | Past tense | S | Accuracy validation' },
    { id: 'Pos_Fun_007', input: 'mama heta enavaa.', category: 'Daily language usage | Future tense | S | Accuracy validation' },
    { id: 'Pos_Fun_008', input: 'mama dhannee naee.', category: 'Daily language usage | Negation (negative form) | S | Accuracy validation' },
    { id: 'Pos_Fun_009', input: 'api yamu.', category: 'Daily language usage | Plural form | S | Accuracy validation' },
    { id: 'Pos_Fun_010', input: 'aayuboovan!', category: 'Greeting / request / response | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_011', input: 'karuNaakaralaa mata podi udhavvak karanna puLuvandha?', category: 'Greeting / request / response | Request form | M | Accuracy validation' },
    { id: 'Pos_Fun_012', input: 'mata nidhimathayi.', category: 'Daily language usage | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_013', input: 'poddak inna', category: 'Word combination / phrase pattern | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_014', input: 'hari hari', category: 'Word combination / phrase pattern | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_015', input: 'Zoom meeting ekak thiyennee.', category: 'Names / places / common English words | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_016', input: 'siiyaa Colombo yanna hadhannee.', category: 'Names / places / common English words | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_017', input: 'mata ID eka saha NIC eka evanna.', category: 'Mixed Singlish + English | Imperative (command) | S | Accuracy validation' },
    { id: 'Pos_Fun_018', input: 'oyaa enavadha?', category: 'Daily language usage | Pronoun variation | S | Accuracy validation' },
    { id: 'Pos_Fun_019', input: 'meeka Rs. 5343 yi.', category: 'Punctuation / numbers | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_020', input: 'meeting eka 7.30 AM ta hadhanna.', category: 'Punctuation / numbers | Imperative (command) | S | Accuracy validation' },
    { id: 'Pos_Fun_021', input: 'ela machan! supiri!!', category: 'Slang / informal language | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_022', input: 'mama oone.', category: 'Daily language usage | Simple sentence | S | Accuracy validation' },
    { id: 'Pos_Fun_023', input: 'mama yanne nae.', category: 'Daily language usage | Negation (negative form) | S | Accuracy validation' },
    { id: 'Pos_Fun_024', input: 'yanavaa gedhara mama.', category: 'Daily language usage | Simple sentence | S | Accuracy validation' },

    // 10 Negative Scenarios (Testing Robustness/Failure)
    { id: 'Neg_Fun_001', input: 'mama  gedhara  yanavaa.', category: 'Formatting (spaces) | Simple sentence | S | Robustness validation' },
    { id: 'Neg_Fun_002', input: 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka saDHahan kaLeeya.', category: 'Formatting (paragraph) | Simple sentence | L | Robustness validation' },
    { id: 'Neg_Fun_003', input: 'mamagedharayanavaa', category: 'Formatting (joined words) | Simple sentence | S | Robustness validation' },
    { id: 'Neg_Fun_004', input: 'mama giyee gedhara, hebaeyi mama late vune.', category: 'Mixed Singlish + English | Compound sentence | M | Robustness validation' },
    { id: 'Neg_Fun_005', input: 'mama gedhara giyavaa.', category: 'Typographical error handling | Simple sentence | S | Robustness validation' },
    { id: 'Neg_Fun_006', input: 'oyaa gedhara giyee kohomadha???!!!', category: 'Punctuation / numbers | Interrogative (question) | S | Robustness validation' },
    { id: 'Neg_Fun_007', input: 'mama gedhara yanavaa @#$%.', category: 'Punctuation / numbers | Simple sentence | S | Robustness validation' },
    { id: 'Neg_Fun_008', input: 'mama giyee gedhara \n hebaeyi mama late vune.', category: 'Formatting (line breaks) | Compound sentence | M | Robustness validation' },
    { id: 'Neg_Fun_009', input: '1234567890', category: 'Punctuation / numbers | Simple sentence | S | Robustness validation' },
    { id: 'Neg_Fun_010', input: '!!!???', category: 'Punctuation / numbers | Simple sentence | S | Robustness validation' },

    // 1 UI Scenario
    { id: 'Pos_UI_001', input: 'test clear', category: 'Empty/cleared input handling | Simple sentence | S | Real-time output update behavior' }
];

test.describe('Singlish to Sinhala Transliteration Assignment', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
        await page.waitForTimeout(2000); // Wait for scripts to load
    });

    // Loop through all 35 cases
    for (const data of testData) {
        test(`${data.id}: Testing input [${data.input.substring(0, 20)}...]`, async ({ page }) => {
            const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
            const outputField = page.locator('textarea').last();

            // Special handling for the UI test (Clear functionality)
            if (data.id === 'Pos_UI_001') {
                await inputField.fill('test');
                await page.waitForTimeout(1000);
                await page.click('button:has-text("Clear")');
                await page.waitForTimeout(500);
                const val = await outputField.inputValue();
                expect(val).toBe("");
                console.log(`${data.id} | SUCCESS: Input cleared correctly`);
            } 
            else {
                // Functional testing logic
                await inputField.fill(data.input);
                await page.waitForTimeout(2500); // Wait for real-time conversion

                const actualOutput = await outputField.inputValue();
                
                // Print result to terminal for your Excel sheet
                console.log('-------------------------------------------');
                console.log(`TC ID: ${data.id}`);
                console.log(`Input: ${data.input}`);
                console.log(`Actual Output: ${actualOutput}`);
                console.log(`Category: ${data.category}`);
                
                // Assertion: Ensure output is generated (not empty)
                expect(actualOutput.length).toBeGreaterThan(0);
            }
        });
    }
});