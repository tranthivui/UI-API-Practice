import { NewUser } from "../../types/toolshop/NewUser";

export function buildUser(overrides: Partial<NewUser>={}):NewUser {
    const unique = crypto.randomUUID();
    return {
        first_name: "Auto",
        last_name: "User",
        dob: "200-12-10",
        phone: "0325986256",
        email: `auto${unique}@example.com`,
        password: "mk135790@",
        address: {
            street: "Street_T",
            city: "City_C",
            state: "State_T",
            country: "Japan",
            postal_code: "1000000"
        },
        ... overrides
    }
}