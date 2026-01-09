import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sequelize.js';

export const Author = sequelize.define(
  'Author',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: 'author',
    timestamps: true,
  }
);
