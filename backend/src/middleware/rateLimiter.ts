import rateLimit from 'express-rate-limit';

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  standardHeaders: true, 
  legacyHeaders: false, 
  message: {
    error: 'Muitas requisições originadas deste IP. Por favor, tente novamente após 15 minutos.',
  },
});

export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 10, 
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Limite de requisições excedido para esta operação sensível. Tente novamente mais tarde.',
  },
});
