import { Locator, Page } from "@playwright/test";

export class NewWindowPage{
    readonly page: Page;
    readonly heading: Locator;

    constructor(page:Page){
        this.page=page;
        this.heading=this.page.getByRole("heading",{name:"New Window",level:3});
    }
}