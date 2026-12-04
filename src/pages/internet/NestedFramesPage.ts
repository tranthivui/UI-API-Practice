import { FrameLocator, Locator, Page } from "@playwright/test";

export class NestedFramesPage{
    private readonly url="nested_frames";
    readonly page: Page;


    constructor(page:Page){
        this.page=page;
    }

    async goto(){
        await this.page.goto(this.url);
    }

    getiFrameText(iframe:FrameLocator):Locator{
        return iframe.locator("body");
    }

    getFrame(name:string,parent?:string):FrameLocator{
        const root = parent? this.page.frameLocator(`frame[name="${parent}"]`) : this.page;
        return root.frameLocator(`frame[name="${name}"]`);
    }
}