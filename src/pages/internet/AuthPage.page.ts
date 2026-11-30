import { Locator, Page } from "@playwright/test";

export class AuthPage{
    private readonly url="basic_auth";
    readonly page: Page;
    readonly successHeading: Locator;

    constructor(page:Page){
        this.page=page;
        this.successHeading=this.page.getByText("Congratulations! You must have the proper credentials.")
    }

    async goto(){
        await this.page.goto(this.url);
    }
}