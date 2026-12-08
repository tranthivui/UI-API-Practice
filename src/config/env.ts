import dotenv from "dotenv"

dotenv.config();

function requireEnv(name: string): string {
    const baseUrlValue = process.env[name];
    if (!baseUrlValue) {
        throw new Error(`Missing env: ${name}`);
    }
    return baseUrlValue;
}

export const ENV = {
    baseUrl: requireEnv("BASE_URL"),
    userEmail: requireEnv("USER_EMAIL"),
    userPassword: requireEnv("USER_PASSWORD"),
    userName: requireEnv("USER_NAME")
}


export const CONDUIT_ENV = {
    url: requireEnv("CONDUIT_URL"),
    apiUrl: `${requireEnv("CONDUIT_API_URL").replace(/\/$/, "")}/`,
    emailPrefix: requireEnv("CONDUIT_EMAIL_PREFIX"),
    password: requireEnv("CONDUIT_PASSWORD"),
}

export const INTERNET_ENV={
    url: requireEnv("INTERNET_URL"),
    username: requireEnv("INTERNET_USERNAME"),
    password: requireEnv("INTERNET_PASSWORD")
}

export const TOOLSHOP_ENV={
    url: requireEnv("TOOLSHOP_URL"),
    apiUrl: `${requireEnv("TOOLSHOP_URL_API_URL").replace(/\/$/, "")}/`,
    emailPrefix: requireEnv("TOOLSHOP_URL_EMAIL_PREFIX"),
    password: requireEnv("TOOLSHOP_URL_PASSWORD"),
}