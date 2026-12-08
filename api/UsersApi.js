class UsersApi {
    constructor(request) {
        this.request = request;
        this.baseUrl = 'https://jsonplaceholder.typicode.com';
    }

    async getUser(userId) {
        return await this.request.get(`${this.baseUrl}/users/${userId}`);
    }

    async createUser(payload) {
        return await this.request.post(`${this.baseUrl}/users`, {
            data: payload,
        });
    }
}

module.exports = { UsersApi };