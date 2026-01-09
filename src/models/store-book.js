import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sequelize.js';

export const StoreBook = sequelize.define(
  'StoreBook',
  {
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    copies: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    sold_out: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: 'store_book',
  }
);
