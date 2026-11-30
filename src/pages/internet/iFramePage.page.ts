import { FrameLocator, Locator, Page } from "@playwright/test";

export class iFramePage{
    private readonly url="nested_frames";
    readonly page: Page;


    constructor(page:Page){
        this.page=page;
    }

    async goto(){
        await this.page.goto(this.url);
    }

    getiFramebyText(iframeName: string):FrameLocator{
        return this.page.frameLocator(`frame[name="${iframeName}"]`);
    };

    getiFrameByIframe(iframe: FrameLocator,iframeName:string):FrameLocator{
        return iframe.frameLocator(`frame[name="${iframeName}"]`);
    };

    getiFrameText(iframe:FrameLocator):Locator{
        return iframe.locator("body");
    }
}