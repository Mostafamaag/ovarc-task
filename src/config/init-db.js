import { sequelize } from './sequelize.js';
import '../models/book.js';
import '../models/author.js';
import '../models/store.js';
import '../models/store-book.js';
import '../models/relations.js';


export const initDb = async () => {
  await sequelize.sync({ alter: true });
};
//sequelize.sync({ force: true })
