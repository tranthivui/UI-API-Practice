import {APIRequest, test as base} from "@playwright/test";
import { NewUser } from "../../types/toolshop/NewUser";
import { ToolShopApi } from "../../api/toolshopApi/ToolshopApi";
import { TempFile } from "../internet/internet.fixture";
import { buildWorkerUser } from "../../data/toolshop/userFactory";
import { TOOLSHOP_ENV } from "../../config/env";

type WorkerFixtures = { 
    workerUser: NewUser; 
    workerToken: string; 
    authApi: ToolShopApi 
};

type TestFixtures  = { 
    guestApi: ToolShopApi
};

async function ensureUser(request: APIRequest, user: NewUser){
    const ctx= await request.newContext({
            baseURL: TOOLSHOP_ENV.apiUrl
        });
        const api=new ToolShopApi(ctx);
        const loginRes=await api.login(user.email, user.password);
        if(!loginRes.ok()){
            const registerRes=await api.registerUser(user);
            if(registerRes.status()!==201){
                throw new Error(`Register failed: ${registerRes.status()} ${await registerRes.text()}`)
            }
        };
        ctx.dispose();
}

export const test=base.extend<TestFixtures,WorkerFixtures>({
    workerUser: [async({playwright},use,workerInfo) =>{
        const user= buildWorkerUser(workerInfo.parallelIndex);
        await ensureUser(playwright.request,user);
        await use(user);
    },{scope:"worker"}]


})