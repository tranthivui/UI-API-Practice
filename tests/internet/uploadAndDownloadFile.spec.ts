import { dialogCases } from "../../src/data/internetData/dialogCases";
import { listIframeInfo } from "../../src/data/internetData/iframeCase";
import { expect, test } from "../../src/fixtures/internet/internet.fixture";
import fs from "fs";
import { NewWindownPage } from "../../src/pages/internet/NewWindownPage.page";

test.describe("Verify upload file", () => {
    const dataTest={
        newWindownHeading: "New Window"
    }
    test("AE08-01: Verify upload file", { tag: ["@ui", "@smoke"] }, async ({ tempFile, uploadFilePage }) => {
        await uploadFilePage.goto();
        await expect(uploadFilePage.headingUpload).toBeVisible();
        await uploadFilePage.uploadFile(tempFile.path);
        await expect(uploadFilePage.headingUploadSuccess).toBeVisible();
        await expect(uploadFilePage.fileName).toHaveText(tempFile.name);
    })

    test("AE08-02: Verify upload file then download", { tag: ["@ui"] }, async ({ tempFile, uploadFilePage, downloadPage }, testInfo) => {
        await uploadFilePage.goto();
        await expect(uploadFilePage.headingUpload).toBeVisible();
        await uploadFilePage.uploadFile(tempFile.path);
        await expect(uploadFilePage.headingUploadSuccess).toBeVisible();
        await downloadPage.goto();
        await expect(downloadPage.headingTitle).toBeVisible();
        const download = await downloadPage.downloadFile(tempFile.name);
        expect(download.suggestedFilename()).toBe(tempFile.name);
        const downloadFilePath = testInfo.outputPath(download.suggestedFilename());
        await download.saveAs(downloadFilePath);
        const uploadFileContent = fs.readFileSync(tempFile.path);
        const downloadContent = fs.readFileSync(downloadFilePath);
        expect(downloadContent.equals(uploadFileContent)).toBeTruthy();
    })

    for (const c of dialogCases) {
        test(`AE08-03: Dialog ${c.name}`, { tag: "@ui" }, async ({ alertsPage }) => {
            await alertsPage.goto();
            const dialog = await alertsPage.clickAndHandleDialog(c.button, c.action, c.promptText);
            expect(dialog.type).toEqual(c.type);
            expect(dialog.message).toEqual(c.message);
            await expect(alertsPage.resultText).toHaveText(c.result);
        })
    }

    test("AE08-04: Dialogn not have handle", { tag: "@ui" }, async ({ alertsPage }) => {
        const buttonName = "Click for JS confirm";
        let result = "";
        for (const c of dialogCases) {
            if (c.button === buttonName) result = c.result;
        }
        await alertsPage.goto();
        await alertsPage.clickButton(buttonName);
        await expect(alertsPage.resultText).toHaveText(result);
    })

    test("AE08-05: Multi windown", async({multiWindownPage})=>{
        await multiWindownPage.goto();
        const popup=await multiWindownPage.openNewWindown();
        const newWindow= new NewWindownPage(popup);
        await expect(newWindow.page).toHaveURL(/\/windows\/new$/);
        await expect(newWindow.heading).toBeVisible();
        await expect(newWindow.heading).toHaveText(dataTest.newWindownHeading);
    })

    for (const i of listIframeInfo) {
        test(`AE08-06: iframe ${i.iframeName}`, { tag: "@ui" }, async ({ iframePage }) => {
            await iframePage.goto();
            let iframe;
            if(i.iframeName!=='frame-top' && i.iframeName!=='frame-bottom'){
                const iframeTop=iframePage.getiFramebyText("frame-top");
                iframe=iframePage.getiFrameByIframe(iframeTop,i.iframeName);
            }else{
                iframe=iframePage.getiFramebyText(i.iframeName);
            }
            if(i.iframeText!==undefined) await expect(iframePage.getiFrameText(iframe)).toHaveText(i.iframeText);
        })
    }

    test("AE08-07-01: Dynamic loading", async({dynamicLoadingPage})=>{
        await dynamicLoadingPage.goto("1");
        await expect(dynamicLoadingPage.heading).toBeVisible();
        await expect(dynamicLoadingPage.result).toBeAttached();
        await expect(dynamicLoadingPage.result).toBeHidden();
        await dynamicLoadingPage.clickStart();
        await expect(dynamicLoadingPage.result).toBeVisible({timeout:10_000});
    })

    test("AE08-07-02: Dynamic loading", async({dynamicLoadingPage})=>{
        await dynamicLoadingPage.goto("2");
        await expect(dynamicLoadingPage.heading).toBeVisible();
        await expect(dynamicLoadingPage.result).not.toBeAttached();
        await dynamicLoadingPage.clickStart();
        await expect(dynamicLoadingPage.result).toBeVisible({timeout:10_000});
    })
})
