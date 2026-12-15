import { APIRequestContext, APIResponse } from "@playwright/test";
import { NewUser } from "../../types/toolshop/NewUser";
import { TOOLSHOP_GET_PRODUCT_API, TOOLSHOP_GET_USER_API, TOOLSHOP_LOGIN_API, TOOLSHOP_REGISTER_API, TOOLSHOP_SEARCH_PRODUCT_API } from "../../config/paths";

export class ToolShopApi {
    private readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    registerUser(account: NewUser): Promise<APIResponse> {
        const regRes = this.request.post(TOOLSHOP_REGISTER_API, {
            data: account
        });
        return regRes;
    }

    login(email: string, password: string): Promise<APIResponse> {
        const loginRes = this.request.post(TOOLSHOP_LOGIN_API, {
            data: {
                email: email,
                password: password
            }
        });
        return loginRes;
    }

    getUser(): Promise<APIResponse> {
        const getRes = this.request.get(TOOLSHOP_GET_USER_API);
        return getRes;
    }

    getProduct(productId: number): Promise<APIResponse> {
        const getProductRes = this.request.get(`${TOOLSHOP_GET_PRODUCT_API}/${productId}`);
        return getProductRes;
    }

    getProducts(): Promise<APIResponse> {
        const getProductsRes = this.request.get(TOOLSHOP_GET_PRODUCT_API);
        return getProductsRes;
    }

    searchProducts(productName: string): Promise<APIResponse> {
        const searchProductRes = this.request.get(TOOLSHOP_SEARCH_PRODUCT_API, {
            params: {
                q: productName
            }
        });
        return searchProductRes;
    }
}