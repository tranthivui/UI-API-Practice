 import { expect } from "playwright/test";
import {test} from "../../../src/fixtures/toolshop/toolshop.fixture";
import { GetMeRes } from "../../../src/types/toolshop/Response";

 test.describe("Verify toolshop testcase",()=>{

    test("TS-API-01",{tag:["@api","@smoke"]}, async({authApi,workerUser})=>{
        const getMeRes=await authApi.getUser();
        expect(getMeRes.status()).toBe(200);
        const getMeResData:GetMeRes=await getMeRes.json();
        expect(getMeResData.email).toBe(workerUser.email);
    })

    
 })