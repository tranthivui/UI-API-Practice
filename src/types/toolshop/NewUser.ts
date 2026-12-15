import { Address } from "./Address"

export type NewUser = {
    first_name: string,
    last_name: string,
    dob: string,
    phone: string,
    email: string,
    password: string,
    address: Address
}
