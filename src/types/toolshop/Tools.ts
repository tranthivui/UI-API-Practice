import { APIResponse, expect } from "@playwright/test";
import { ToolshopApi } from "../../api/toolshopApi/ToolshopApi";
import { NewUser } from "./NewUser";
import { randomUUID } from "crypto";
import { buildUser } from "../../data/toolshop/userFactory";

export type Tools = {
    guestApi: ToolshopApi;
    badTokenApi: ToolshopApi;
    workerUser: NewUser
}

export type NegativeCase = {
    name: string;
    send: (t: Tools) => Promise<APIResponse>;
    status: number;
    expectedBody: Record<string, unknown>
}

export const NegativeCases = [
    { name: "me without token", send: t => t.guestApi.getUser(), status: 401, expectedBody: { message: "Unauthorized" } },
    { name: "me with bad token", send: t => t.badTokenApi.getUser(), status: 401, expectedBody: { message: "Unauthorized" } }, 
    {
        name: "login wrong password",
        send: t => t.guestApi.login(`nouser-${randomUUID()}@example.com`, "Wrong@1234"), 
        status: 401, expectedBody: { error: "Unauthorized" }
    },
    {
        name: "register duplicate email",
        send: t => t.guestApi.registerUser(buildUser({ email: t.workerUser.email })),           
        status: 409, expectedBody: { email: [expect.stringContaining("already exists")] }
    },
] satisfies NegativeCase[];