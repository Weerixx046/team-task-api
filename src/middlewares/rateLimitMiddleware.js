const rateLimit = require('express-rate-limit');

const isTest = process.env.NODE_ENV === 'test';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes 
  max: 10, // ยิงผิดหรือถูกได้ไม่เกิน 10 ครั้ง ต่อ IP ใน 15 นาที
  skip: () => isTest, // skip while test  Jest for not  429 to many request
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again later.' }
});

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // สมัครได้ไม่เกิน 5 บัญชี ต่อ IP ใน 1 ชั่วโมง
  skip: () => isTest,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many accounts created from this IP. Please try again later.' }
});

module.exports = { loginLimiter, registerLimiter };