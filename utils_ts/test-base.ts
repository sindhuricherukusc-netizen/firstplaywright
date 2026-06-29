//const base = require('@playwright/test');

import { test as baseTest } from '@playwright/test';
interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
}

export const customtest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>({
    testDataForOrder: async ({}, use) => {
        await use({
            username: 'anshikaw@gmail.com',
            password: 'Learning@830$3mK3',
            productName: 'ADIDAS ORIGINAL',
        });
    },
});
