import { faker } from "@faker-js/faker";

export class UserGenerator {
  static generateRandomUser() {
    const suffix = faker.string.alphanumeric(8).toLowerCase();

    const username = `usr_${suffix}`;

    const email = `${username}@example.com`;

    const password = faker.internet.password({ length: 12 });

    return { username, email, password };
  }
}
