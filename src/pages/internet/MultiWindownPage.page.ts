import { Locator, Page } from "@playwright/test";

export class MultiWindownPage{
    private readonly url="windows";
    readonly page: Page;
    readonly clickHere: Locator;

    constructor(page:Page){
        this.page=page;
        this.clickHere=this.page.getByRole("link",{name:"Click Here"});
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