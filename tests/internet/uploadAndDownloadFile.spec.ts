import { dialogCases } from "../../src/data/internetData/dialogCases";
import { listIframeInfo } from "../../src/data/internetData/iframeCase";
import { expect, test } from "../../src/fixtures/internet/internet.fixture";
import fs from "fs";

test.describe("Verify upload file", () => {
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
})
