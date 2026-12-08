import { APIRequestContext } from "@playwright/test";

export class ToolShopApi{
    private readonly request: APIRequestContext;

    constructor(request:APIRequestContext){
        this.request=request;
    }

    async registerUser(){
        
    }
}