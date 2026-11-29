import { FrameLocator, Locator, Page } from "@playwright/test";

export class iFramePage{
    private readonly url="nested_frames";
    readonly page: Page;
    // readonly iframeTop: FrameLocator;
    // readonly iframeLeft: FrameLocator;
    // readonly iframeMiddle: FrameLocator;
    // readonly iframeRight: FrameLocator;
    // readonly iframeBottom: FrameLocator;
    // readonly iframeLeftText: Locator;
    // readonly iframeMiddleText: Locator;
    // readonly iframeRightText: Locator;
    // readonly iframeBottomText: Locator;

    constructor(page:Page){
        this.page=page;
        // this.iframeTop=this.page.frameLocator(`frame[name="frame-top"]`);
        // this.iframeLeft=this.iframeTop.frameLocator(`frame[name="fframe-left"]`);
        // this.iframeMiddle=this.iframeTop.frameLocator(`frame[name="frame-middle"]`);
        // this.iframeRight=this.iframeTop.frameLocator(`frame[name="frame-right"]`);
        // this.iframeBottom=this.page.frameLocator(`frame[name="frame-bottom"]`);
        // this.iframeLeftText= this.iframeLeft.locator("body");
        // this.iframeMiddleText= this.iframeMiddle.locator("body");
        // this.iframeRightText= this.iframeRight.locator("body");
        // this.iframeBottomText= this.iframeBottom.locator("body");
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