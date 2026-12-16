import { NewUser } from "../NewUser"
import { Product } from "../Product"
import { Address } from "./Address"

export type GetMeRes = {
    id: string,
    provider: string | null,
    first_name: string,
    last_name: string,
    phone: string,
    dob: string,
    email: string,
    totp_enabled: boolean,
    created_at: string,
    address: Address
}

export type RegisterRes = {
    user: NewUser
}

export type LoginRes = {
    access_token: string,
    token_type: string,
    expires_in: number
}

export type GetProductsRes = {
    current_page: number;
    data: Product[];
    last_page: number;
    per_page: number;
    total: number
}

export type GetProductRes = {
    product: Product
}