import { faker } from "@faker-js/faker";

export interface RegistrationDetails {
  name: string;
  email: string;
  password: string;
  birthDate: Date;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export function createRegistrationDetails(): RegistrationDetails {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    name: `${firstName} ${lastName}`,
    email: `pw-${faker.string.uuid()}@example.com`,
    password: faker.internet.password({ length: 16 }),
    birthDate: faker.date.birthdate({ min: 18, max: 65, mode: "age" }),
    firstName,
    lastName,
    company: faker.company.name(),
    address: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: "United States",
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode(),
    mobileNumber: faker.string.numeric(10),
  };
}

export function createPaymentDetails(): {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
} {
  return {
    nameOnCard: faker.person.fullName(),
    cardNumber: faker.finance.creditCardNumber(),
    cvc: faker.finance.creditCardCVV(),
    expiryMonth: String(faker.number.int({ min: 1, max: 12 })),
    expiryYear: String(faker.number.int({ min: 2027, max: 2032 })),
  };
}
