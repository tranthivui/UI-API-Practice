import { APIRequestContext, APIResponse } from "@playwright/test";
import { NewUser } from "../../types/toolshop/NewUser";
import { TOOLSHOP_GET_USER_API, TOOLSHOP_REGISTER_API } from "../../config/paths";

export class ToolShopApi{
    private readonly request: APIRequestContext;

    constructor(request:APIRequestContext){
        this.request=request;
    }

    async registerUser(account: NewUser): Promise<APIResponse>{
        const regRes=this.request.post(TOOLSHOP_REGISTER_API, {
            data :account
        });
        return regRes;
    }

    async getUser(token:string) : Promise<APIResponse>{
        const getRes=this.request.get(TOOLSHOP_GET_USER_API,{
            headers:{
                Authorization: `Bearer ${token}`
            }
        });
        return getRes;
    }
}