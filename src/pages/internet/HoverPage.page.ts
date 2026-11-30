import { Locator, Page } from "@playwright/test";
import { UserInfo } from "../../data/internetData/hoverCases";

export class HoverPage {
    private readonly url = "hovers";
    readonly page: Page;
    readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = this.page.getByRole("heading", { name: "Hovers", level: 3 });
    }

    getFigure(user: string): Locator {
        return this.page.locator(".figure").filter({
            hasText: `${user}`
        });
    }

    async hoverUser(user: string) {
        await this.getFigure(user).getByRole("img").hover();
    }

    getUserName(user: string): Locator {
        return this.getFigure(user).getByText(`${user}`);
    }

    getProfileLink(user: string): Locator {
        return this.getFigure(user).getByRole("link", { name: "View profile" });
    }

    async goto(){
        await this.page.goto(this.url);
    }
}