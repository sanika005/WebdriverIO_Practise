// import { Then } from '@wdio/cucumber-framework';
// import { cucumberJson } from '@wdio/cucumberjs-json-reporter';

// Then('user attaches a screenshot', async function () {
//     const screenshot = await browser.takeScreenshot();
//     cucumberJson.attach(screenshot, 'image/png');
//     await this.attach(screenshot, 'image/png');
// });
import { Then } from '@cucumber/cucumber';
import fs from 'fs';
import path from 'path';

Then('user attaches a screenshot', async function () {
    // Take screenshot
    const screenshot = await browser.takeScreenshot();

    // Define folder path
    const screenshotDir = path.join(process.cwd(), 'reports', 'screenshots');
    if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

    // Define unique screenshot name
    const fileName = `screenshot_${Date.now()}.png`;
    const filePath = path.join(screenshotDir, fileName);

    // Save screenshot file
    fs.writeFileSync(filePath, screenshot, 'base64');

    // Attach screenshot to report
    this.attach(fs.readFileSync(filePath), 'image/png');
});


