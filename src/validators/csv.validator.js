import Joi from 'joi';

export const csvRowSchema = Joi.object({
  store_name: Joi.string().required(),
  store_address: Joi.string().required(),
  book_name: Joi.string().required(),
  pages: Joi.number().integer().required(),
  author_name: Joi.string().required(),
  price: Joi.number().precision(2).required(),
  logo: Joi.string().optional().allow(''),
});
