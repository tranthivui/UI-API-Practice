import { Locator, Page } from "@playwright/test";

export class DynamicLoadingPage{
    private readonly url="dynamic_loading/";
    readonly page: Page;
    readonly heading: Locator;
    readonly startBtn: Locator;
    readonly result: Locator;

    constructor(page:Page){
        this.page=page;
        this.heading=this.page.getByRole("heading",{name:"Dynamically Loaded Page Elements", level:3});
        this.startBtn=this.page.getByRole("button",{name:"Start"});
        this.result=this.page.getByText("Hello World!");
    }

    async goto(pageNumber:string){
        await this.page.goto(`${this.url}${pageNumber}`);
    }

    async clickStart(){
        await this.startBtn.click();
    }
}