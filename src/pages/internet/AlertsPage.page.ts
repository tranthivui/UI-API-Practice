import { Locator, Page } from "@playwright/test";
import { resolve } from "node:dns";
import { message } from "../../data/message";

type DialogInfo = {
    type: string,
    message: string
};

export class AlertsPage {
    private page:Page;
    private readonly url="javascript_alerts";
    readonly resultText: Locator;

    constructor(page:Page){
        this.page=page;
        this.resultText= this.page.locator("#result");
    }

    async clickAndHandleDialog(button: string, action: "accept" | "dismiss", promptText?: string):Promise<DialogInfo> {
        const dialogInfo=new Promise<DialogInfo>((resolve) =>{
            this.page.once("dialog", async(dialog)=>{
                const info={
                    type: dialog.type(), message: dialog.message()
                };
                if(action === "accept") await dialog.accept(promptText);
                else await dialog.dismiss();
                resolve(info);
            });
        });
        await this.page.getByRole("button", {name: button}).click();
        return dialogInfo;
    }

    async goto(){
        await this.page.goto(this.url);
    }

    async clickButton(buttonName:string){
        (await this.getButton(buttonName)).click();
    }

    async getButton(buttonName:string){
        return this.page.getByRole("button",{name:buttonName});
    }
}
