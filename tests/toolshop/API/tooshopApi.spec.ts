 import { expect } from "playwright/test";
import {test} from "../../../src/fixtures/toolshop/toolshop.fixture";
import { GetMeRes, GetProductsRes } from "../../../src/types/toolshop/Response";
import { NegativeCases } from "../../../src/types/toolshop/Tools";
import { SearchCases } from "../../../src/data/toolshop/Search";

 test.describe("Verify toolshop testcase",()=>{

    test("TS-API-01",{tag:["@api","@smoke"]}, async({authApi,workerUser})=>{
        const getMeRes=await authApi.getUser();
        expect(getMeRes.status()).toBe(200);
        const getMeResData:GetMeRes=await getMeRes.json();
        expect(getMeResData.email).toBe(workerUser.email);
    })

    for(const c of NegativeCases){
        test(`TS-API-02: ${c.name}`, { tag: "@api" }, async({guestApi, badTokenApi, workerUser})=>{
            const res = await c.send({guestApi, badTokenApi, workerUser});
            expect(res.status()).toBe(c.status);
            expect(await res.json()).toMatchObject(c.expectedBody);
        })
    }

    for(const c of SearchCases){
        test(`TS-API-03: Search ${c.keyword}`, { tag: "@api" }, async({guestApi})=>{
            const res = await guestApi.searchProducts(c.keyword);
            expect(res.status()).toBe(200);
            const resData:GetProductsRes=await res.json();
            if(c.expectEmpty===true){
                expect(resData.data).toHaveLength(0);
            }else{
                
            }
        })
    }
 })