export const examConfig = {
    baseUrl: 'https://automationexercise.com',
    defaultTimeoutMs: 7000,
    headless: process.env.HEADLESS === '1',
    password: 'Exam@123'
} as const;
