import { TOOLSHOP_ENV } from "../../config/env";
import { Address } from "../../types/toolshop/Address";
import { NewUser } from "../../types/toolshop/NewUser";

export function buildUser(overrides: Partial<NewUser> = {}): NewUser {
    const unique = crypto.randomUUID();
    return {
        first_name: "Auto",
        last_name: "User",
        dob: "2000-12-10",
        phone: "0325986256",
        email: `auto${unique}@example.com`,
        password: `${TOOLSHOP_ENV.password}`,
        address: defaultAddress,
        ...overrides
    }
}

export function buildWorkerUser(parallelIndex: number): NewUser {
    return buildUser({
        email: `${TOOLSHOP_ENV.emailPrefix}+w${parallelIndex}@example.com`
    })
}

const defaultAddress: Address={
    street: "Street_T",
    house_number: "123",
    city: "City_C",
    state: "State_T",
    country: "Japan",
    postal_code: "1000000"
}