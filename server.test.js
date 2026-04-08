const request = require('supertest');
const app = require('./app'); // Assuming your server is exported from app.js

describe('Server Endpoints', () => {
	test('GET / should return 200', async () => {
		const response = await request(app).get('/');
		expect(response.statusCode).toBe(200);
	});

	test('POST /data should return 201', async () => {
		const response = await request(app).post('/data').send({ key: 'value' });
		expect(response.statusCode).toBe(201);
		expect(response.body).toHaveProperty('id');
	});
});