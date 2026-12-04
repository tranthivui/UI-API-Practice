import { dialogCases } from "../../src/data/internetData/dialogCases";
import { listIframeInfo } from "../../src/data/internetData/iframeCase";
import { expect, test } from "../../src/fixtures/internet/internet.fixture";
import fs from "fs";
import { NewWindowPage } from "../../src/pages/internet/NewWindownPage.page";
import { hoverCases } from "../../src/data/internetData/hoverCases";
import { basicAuthCases } from "../../src/data/internetData/basicAuthCases";
import { INTERNET_ENV } from "../../src/config/env";

test.describe("Verify upload file", () => {
    const dataTest = {
        newWindownHeading: "New Window",
        basicAuthUrl: "/basic_auth"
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
        await expect(downloadPage.getFileLink(tempFile.name)).toBeVisible();
        const download = await downloadPage.downloadFile(tempFile.name);
        expect(download.suggestedFilename()).toBe(tempFile.name);
        const downloadFilePath = testInfo.outputPath(download.suggestedFilename());
        await download.saveAs(downloadFilePath);
        const downloadContent = fs.readFileSync(downloadFilePath, "utf-8");
        expect(downloadContent).toBe(tempFile.content);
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

    test("AE08-04: Dialog not have handle", { tag: "@ui" }, async ({ alertsPage }) => {
        const buttonName = "Click for JS confirm";
        const result = "You clicked: Cancel";
        await alertsPage.goto();
        await alertsPage.clickButton(buttonName);
        await expect(alertsPage.resultText).toHaveText(result);
    })

    test("AE08-05: Multi windown", { tag: "@ui" }, async ({ multiWindowPage }) => {
        await multiWindowPage.goto();
        const popup = await multiWindowPage.openNewWindow();
        const newWindow = new NewWindowPage(popup);
        await expect(newWindow.page).toHaveURL(/\/windows\/new$/);
        await expect(newWindow.heading).toBeVisible();
        await expect(newWindow.heading).toHaveText(dataTest.newWindownHeading);

        await expect(multiWindowPage.page).toHaveURL(/\/windows$/);
        await expect(multiWindowPage.heading).toBeVisible();

        await popup.close();
        expect(popup.isClosed()).toBe(true);
        await expect(multiWindowPage.heading).toBeVisible();
    })

    for (const i of listIframeInfo) {
        test(`AE08-06: iframe ${i.iframeName}`, { tag: "@ui" }, async ({ nestedFramePage }) => {
            await nestedFramePage.goto();
            const frame = nestedFramePage.getFrame(i.iframeName, i.parent);
            await expect(nestedFramePage.getiFrameText(frame)).toHaveText(i.iframeText);
        })
    }

    test("AE08-07-01: Dynamic loading", {tag: "@ui"}, async ({ dynamicLoadingPage }) => {
        await dynamicLoadingPage.goto("1");
        await expect(dynamicLoadingPage.heading).toBeVisible();
        await expect(dynamicLoadingPage.result).toBeAttached();
        await expect(dynamicLoadingPage.result).toBeHidden();
        await dynamicLoadingPage.clickStart();
        await expect(dynamicLoadingPage.result).toBeVisible({ timeout: 10_000 });
    })

    test("AE08-07-02: Dynamic loading", async ({ dynamicLoadingPage }) => {
        await dynamicLoadingPage.goto("2");
        await expect(dynamicLoadingPage.heading).toBeVisible();
        await expect(dynamicLoadingPage.result).not.toBeAttached();
        await dynamicLoadingPage.clickStart();
        await expect(dynamicLoadingPage.result).toBeVisible({ timeout: 10_000 });
    })


    for (const i of hoverCases) {
        test(`AE08-08: hover ${i.name}`, { tag: "@ui" }, async ({ hoverPage }) => {
            await hoverPage.goto();
            await expect(hoverPage.heading).toBeVisible();
            await expect(hoverPage.getUserName(i.name)).toBeHidden();
            await expect(hoverPage.getProfileLink(i.name)).toBeHidden();
            await hoverPage.hoverUser(i.name);
            await expect(hoverPage.getUserName(i.name)).toHaveText(i.name);
            await expect(hoverPage.getProfileLink(i.name)).toHaveAttribute("href", i.profilePath);
        })
    }

    test("AE08-09-UI: Goto with correct basic auth", { tag: "@ui" }, async ({ authPage }) => {
        await authPage.goto();
        await expect(authPage.successHeading).toBeVisible();
    });

    for (const c of basicAuthCases ) {
        test(`AE08-09-API: Basic auth API ${c.name}`, { tag: "@api" }, async ({ playwright }) => {
            const api = await playwright.request.newContext({
                baseURL: INTERNET_ENV.url,
                httpCredentials: c.credentials
            });
            try {
                const res = await api.get(dataTest.basicAuthUrl);
                expect(res.status()).toBe(c.status);
            } finally {
                await api.dispose();
            }
        })
    }
})
