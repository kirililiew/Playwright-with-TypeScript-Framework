import { Page, Locator, expect } from "@playwright/test";
import articleData from "../test-data/articleData.json";
/**
 * This is the page object for the Home Page.
 * @export
 * @class ArticlePage
 * @typedef {ArticlePage}
 */
export class ArticlePage {
  constructor(private page: Page) {}
  get linkNewArticle(): Locator {
    return this.page.getByRole("link", { name: "New Article" });
  }
  get articleTitle(): Locator {
    return this.page.getByRole("textbox", { name: "Article Title" });
  }
  get aboutArticle(): Locator {
    return this.page.getByRole("textbox", {
      name: "What's this article about?",
    });
  }
  get articleDescription(): Locator {
    return this.page.getByRole("textbox", { name: "Write your article (in" });
  }
  get buttonPublish(): Locator {
    return this.page.getByRole("button", { name: "Publish Article" });
  }
  get tags(): Locator {
    return this.page.getByRole("textbox", { name: "Enter tags" });
  }
  get buttonEdit(): Locator {
    return this.page.getByRole("link", { name: "Edit Article" }).first();
  }
  get buttonDelete(): Locator {
    return this.page.getByRole("button", { name: "Delete Article" }).first();
  }

  async createArticle() {
    await this.linkNewArticle.click();
    await this.articleTitle.fill(articleData.create.article.title);
    await this.aboutArticle.fill(articleData.create.article.description);
    await this.articleDescription.fill(articleData.create.article.body);

    for (const tag of articleData.create.article.tagList) {
      await this.tags.fill(tag);
      await this.page.keyboard.press("Enter");
    }
    await this.buttonPublish.click();
  }
  // async editArticle() {
  //   await this.buttonEdit.click();

  //   await this.articleTitle.clear();
  //   await this.articleTitle.fill(articleData.update.article.title);

  //   await this.aboutArticle.clear();
  //   await this.aboutArticle.fill(articleData.update.article.description);

  //   await this.articleDescription.clear();
  //   await this.articleDescription.fill(articleData.update.article.body);

  //   await this.tags.click();
  //   for (let i = 0; i < 10; i++) {
  //     await this.page.keyboard.press("Backspace");
  //   }

  //   for (const tag of articleData.update.article.tagList) {
  //     await this.tags.fill(tag);
  //     await this.page.keyboard.press("Enter");
  //   }

  //   await this.buttonPublish.click();
  // }
}
