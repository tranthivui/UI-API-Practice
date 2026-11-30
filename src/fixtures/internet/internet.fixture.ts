import {test as base} from "@playwright/test";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import { UploadFilePage } from "../../pages/internet/UploadFilePage.page";
import { DownloadPage } from "../../pages/internet/DownloadPage.page";
import { AlertsPage } from "../../pages/internet/AlertsPage.page";
import { iFramePage } from "../../pages/internet/iFramePage.page";
import { MultiWindownPage } from "../../pages/internet/MultiWindownPage.page";
import { DynamicLoadingPage } from "../../pages/internet/DynamicLoadingPage.page";
import { HoverPage } from "../../pages/internet/HoverPage.page";
import { AuthPage } from "../../pages/internet/AuthPage.page";
import { INTERNET_ENV } from "../../config/env";

export type TempFile={
    path: string,
    name: string,
    content: string
};

type InternetFixture={
    tempFile: TempFile;
    uploadFilePage: UploadFilePage;
    downloadPage: DownloadPage;
    alertsPage: AlertsPage;
    iframePage: iFramePage;
    multiWindownPage: MultiWindownPage;
    dynamicLoadingPage: DynamicLoadingPage;
    hoverPage: HoverPage;
    authPage: AuthPage
}

 export const test=base.extend<InternetFixture>({
    tempFile: async({},use,testInfo)=>{
        const id=randomUUID();
        const name=`ae08-${id}.txt`;
        const content=`AE08 upload test ${id}`;
        const path=testInfo.outputPath(name);
        await fs.writeFile(path,content,"utf-8");
        await use({path,name,content});
    },

    uploadFilePage: async({page},use)=>{
        const uploadFilePage=new UploadFilePage(page);
        await use(uploadFilePage);
    },

    downloadPage: async({page},use)=>{
        const downloadPage=new DownloadPage(page);
        await use(downloadPage);
    },

    alertsPage: async({page},use)=>{
        const alertsPage=new AlertsPage(page);
        await use(alertsPage);
    },

    iframePage: async({page},use)=>{
        const iframePage=new iFramePage(page);
        await use(iframePage);
    },

    multiWindownPage: async({page},use)=>{
        const multiWindownPage=new MultiWindownPage(page);
        await use(multiWindownPage);
    },

    dynamicLoadingPage: async({page},use)=>{
        const dynamicLoadingPage=new DynamicLoadingPage(page);
        await use(dynamicLoadingPage);
    },

    hoverPage: async({page},use)=>{
        const hoverPage=new HoverPage(page);
        await use(hoverPage);
    },

    authPage: async({browser},user)=>{
        const context=await browser.newContext({
            baseURL: INTERNET_ENV.url,
            httpCredentials:{
                username: INTERNET_ENV.username,
                password: INTERNET_ENV.password
            },
        });
        const page=await context.newPage();
        const authPage=new AuthPage(page);
        await user(authPage);
        await context.close();
    }
});

export {expect} from "@playwright/test"