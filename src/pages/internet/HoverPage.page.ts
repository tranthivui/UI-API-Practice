import { Locator, Page } from "@playwright/test";

export class HoverPage{
    private readonly url="hovers";
    readonly page:Page;
    readonly heading: Locator;

    constructor(page:Page){
        this.page=page;
        this.heading=this.page.getByRole("heading",{name:"Hovers", level:3})
    }
}