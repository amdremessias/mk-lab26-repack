const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { authenticate } = require('../../middleware/auth');
const { authLimiter } = require('../../middleware/security');
const controller = require('./auth.controller');

const validateRegister = [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Nome deve ter entre 2 e 100 caracteres'),
  body('email').isEmail().normalizeEmail().withMessage('E-mail inválido'),
  body('password').isLength({ min: 8 }).withMessage('Senha deve ter no mínimo 8 caracteres')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Senha deve conter maiúscula, minúscula e número'),
  body('role').optional().isIn(['client', 'provider']).withMessage('Role inválida'),
  body('phone').optional().isMobilePhone('pt-BR').withMessage('Telefone inválido'),
];

const validateLogin = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
];

// Rotas públicas (com rate limiting rigoroso)
router.post('/register', authLimiter, validateRegister, controller.register);
router.post('/login', authLimiter, validateLogin, controller.login);
router.post('/refresh', controller.refreshToken);

// Rotas autenticadas
router.post('/logout', authenticate, controller.logout);
router.get('/me', authenticate, controller.me);

module.exports = router;
