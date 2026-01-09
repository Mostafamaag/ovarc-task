import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sequelize.js';

export const Book = sequelize.define(
  'Book',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    pages: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: 'book',
    timestamps: true,
  }
);
