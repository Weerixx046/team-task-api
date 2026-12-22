const request = require('supertest');
const app = require('../src/app');

describe('App Smoke Test',()=>{
    test('Unknow route should return 404',async()=>{
        const res = await request(app).get('/unknown-route');
        expect(res.statusCode).toBe(404);
    });
});