import { APIRequest, test as base, Page } from "@playwright/test";
import { NewUser } from "../../types/toolshop/NewUser";
import { buildWorkerUser } from "../../data/toolshop/userFactory";
import { TOOLSHOP_ENV } from "../../config/env";
import { LoginRes } from "../../types/toolshop/Response";
import { ToolshopApi } from "../../api/toolshopApi/ToolshopApi";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import { TempFile } from "../../types/toolshop/TempFile";

type WorkerFixtures = {
    workerUser: NewUser;
    workerToken: string;
    authApi: ToolshopApi
};

type TestFixtures = {
    guestApi: ToolshopApi,
    loggedInPage: Page;
    templateFile: TempFile;
    badTokenApi: ToolshopApi
};

async function ensureUser(request: APIRequest, user: NewUser) {
    const ctx = await request.newContext({
        baseURL: TOOLSHOP_ENV.apiUrl
    });
    const api = new ToolshopApi(ctx);
    const loginRes = await api.login(user.email, user.password);
    if (!loginRes.ok()) {
        const registerRes = await api.registerUser(user);
        if (registerRes.status() !== 201) {
            throw new Error(`Register failed: ${registerRes.status()} ${await registerRes.text()}`)
        }
    };
    ctx.dispose();
}

export const test = base.extend<TestFixtures, WorkerFixtures>({
    workerUser: [async ({ playwright }, use, workerInfo) => {
        const user = buildWorkerUser(workerInfo.parallelIndex);
        await ensureUser(playwright.request, user);
        await use(user);
    }, { scope: "worker" }],

    workerToken: [async ({ playwright, workerUser }, use) => {
        const ctx = await playwright.request.newContext({
            baseURL: TOOLSHOP_ENV.apiUrl
        });
        const api = new ToolshopApi(ctx);
        const loginRes = await api.login(workerUser.email, workerUser.password);
        if (!loginRes.ok()) throw new Error(`Login failed: ${loginRes.status()} and ${await loginRes.body()}`);
        const loginResData: LoginRes = await loginRes.json();
        await use(loginResData.access_token);
        ctx.dispose();
    }, { scope: "worker" }],

    authApi: [async({playwright, workerToken}, use)=>{
        const ctx=await playwright.request.newContext({
            baseURL: TOOLSHOP_ENV.apiUrl,
            extraHTTPHeaders:{
                Authorization: `Bearer ${workerToken}`
            }
        });
        await use(new ToolshopApi(ctx));
        await ctx.dispose();
    }, {scope:"worker"}],

    guestApi: async({playwright}, use)=>{
        const ctx=await playwright.request.newContext({
            baseURL: TOOLSHOP_ENV.apiUrl
        });
        const api=new ToolshopApi(ctx);
        await use(api);
        await ctx.dispose();
    },

    loggedInPage: async({page, workerToken},use)=>{
        await page.addInitScript(({key,token})=>{
            window.localStorage.setItem(key,token);
        }, {key: "auth-token", token: workerToken});
        await use(page);
    },

    templateFile: async({}, use, testInfo)=>{
        const name=`ae09-${randomUUID()}.txt`;
        const path=testInfo.outputPath(name);
        await fs.writeFile(path,"");
        await use({ path, name});
    },

    badTokenApi: async({playwright}, use)=>{
        const ctx=await playwright.request.newContext({
            baseURL: TOOLSHOP_ENV.apiUrl,
            extraHTTPHeaders:{
                Authorization: `Bearer abc`
            }
        });
        await use(new ToolshopApi(ctx));
        ctx.dispose();
    }
})