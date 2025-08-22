import { faker } from '@faker-js/faker';

export interface RegistrationBasicInfo {
    password: string;
    day: string;
    month: string;
    year: string;
    gender?: 'mr' | 'mrs';
}

export interface RegistrationAddress {
    firstName: string;
    lastName: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobile: string;
}

export interface RegistrationDataPayload {
    basic: RegistrationBasicInfo;
    address: RegistrationAddress;
    email: string;
    name: string;
}

export class RegistrationDataFactory {
    static create(): RegistrationDataPayload {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const email = faker.internet.email({ firstName, lastName, provider: 'example.com' });
        return {
            name: `${firstName} ${lastName}`,
            email,
            basic: {
                password: 'Test@123',
                day: '10',
                month: 'May',
                year: '1990',
                gender: 'mr'
            },
            address: {
                firstName,
                lastName,
                company: faker.company.name(),
                address1: faker.location.streetAddress(),
                address2: 'Suite 100',
                country: 'Canada',
                state: 'Quebec',
                city: 'Montreal',
                zipcode: 'H1A1A1',
                mobile: faker.string.numeric(10)
            }
        };
    }
}
