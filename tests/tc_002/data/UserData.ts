import { faker } from "@faker-js/faker";
export interface UserData {
    name: string;
    email: string;
    password: string;
}


//Contact data:  name, email, subject and message
export interface ContactData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export const userData: UserData = {
    name: 'Terrill Graham',
    email: 'Terrill_Graham@example.com',
    password: 'Test@123'
};

export const userData1: UserData = {
    name: 'Reed Rempel',
    email: 'Reed_Rempel@example.com',
    password: 'YuIxxJGkkb_WMU'
};
export const userData3: UserData = {
    name: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password()
}
// for contact us page
export const contactData: ContactData = {
    name: faker.internet.displayName(),
    email: faker.internet.email(),
    subject: faker.company.catchPhrase(),
    message: faker.lorem.paragraph(5)
}