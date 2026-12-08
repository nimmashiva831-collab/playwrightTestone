
const { test, expect } = require('@playwright/test');
const { UsersApi } = require('../api/UsersApi');
test.describe('Users API Testing', () => {

    let usersApi;

    test.beforeEach(async ({ request }) => {
        usersApi = new UsersApi(request);
    });

    test('GET user details - Status and body validation', async () => {

        const response = await usersApi.getUser(1);

        // Validate status code
        expect(response.status()).toBe(200);

        // Read JSON response
        const responseBody = await response.json();

        // Validate response fields
        expect(responseBody.id).toBe(1);

        expect(responseBody.name).toBe('Leanne Graham');

        expect(responseBody.username).toBe('Bret');

        expect(responseBody.email).toContain('@');

        console.log(responseBody);

    });

    
    test('POST create user - Validate response', async () => {
        const userData = {
            name: 'Shiva Kumar',
            username: 'shiva',
            email: 'shiva@example.com'
        };

        const response = await usersApi.createUser(userData);

        // Validate status code
        expect(response.status()).toBe(201);

        // Read response
        const responseBody = await response.json();

        // Validate response data
        expect(responseBody.name).toBe('Shiva Kumar');
        expect(responseBody.username).toBe('shiva');
        expect(responseBody.email).toBe('shiva@example.com');

        // Validate generated ID
        expect(responseBody.id).toBeTruthy();

        console.log(responseBody);
    });

});


