import { NewUser } from "../NewUser"
import { Product } from "../Product"

export type getMeRes = {
    id: string,
    provider: string | null,
    user: NewUser
}

export type registerRes = {
    user: NewUser
}

export type loginRes = {
    access_token: string,
    token_type: string,
    expires_in: number
}

export type getProductsRes={
    current_page: number; 
    data: Product[]; 
    last_page: number; 
    per_page: number; 
    total: number
}

export type getProductRes={
    product: Product
}