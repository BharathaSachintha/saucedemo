import { faker } from '@faker-js/faker';

export function getRandomFirstName(): string {
  return faker.person.firstName();
}

export function getRandomLastName(): string {
  return faker.person.lastName();
}

export function getRandomZipCode(length: number = 5): string {
  return faker.string.numeric(length);
}

export function getRandomUserDetails() {
  return {
    firstName: getRandomFirstName(),
    lastName: getRandomLastName(),
    zipCode: getRandomZipCode()
  };
}

export function getRandomInteger(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getRandomString(length: number = 8): string {
  const chars: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let result: string = '';

  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return result;
}

export function getRandomEmail(): string {
  return `${getRandomString(6).toLowerCase()}@test.com`;
}

export function getRandomPrice(min: number = 1, max: number = 500): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(2));
}

export function getRandomFromArray<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}