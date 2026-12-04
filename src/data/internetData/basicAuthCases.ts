import { INTERNET_ENV } from "../../config/env"

export type BaseInfo={
    name: string,
    credentials?: {
        username: string,
        password: string,
    },
    status: number
}

export const basicAuthCases=[
    { name: "correct credentials", credentials: { username: INTERNET_ENV.username, password: INTERNET_ENV.password }, status: 200 },
    { name: "wrong password", credentials: { username: INTERNET_ENV.username, password: "wrong-pass" }, status: 401 },
    { name: "no credentials", credentials: undefined, status: 401 },
] satisfies BaseInfo[]