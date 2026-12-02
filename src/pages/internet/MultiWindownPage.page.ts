import { Locator, Page } from "@playwright/test";

export class MultiWindownPage{
    private readonly url="windows";
    readonly page: Page;
    readonly clickHere: Locator;
    readonly heading: Locator;

    constructor(page:Page){
        this.page=page;
        this.clickHere=this.page.getByRole("link",{name:"Click Here"});
        this.heading=this.page.getByRole("heading",{name: "Opening a new window", level:3 })
    }

    async goto(){
        await this.page.goto(this.url);
    }

    async openNewWindown():Promise<Page>{
        const popupPromise=this.page.waitForEvent("popup");
        await this.clickHere.click();
        const popup=await popupPromise;
        await popup.waitForLoadState();
        return popup;
    }
}