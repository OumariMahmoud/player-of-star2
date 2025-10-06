import { DataTypes } from "sequelize";

export default (sequelize) => {
  return sequelize.define("user", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(45), allowNull: false },
    Email: { type: DataTypes.STRING(45), allowNull: false, unique: true },
    password: { type: DataTypes.STRING(45), allowNull: false },
    many: { type: DataTypes.INTEGER, allowNull: true },
  }, {
    tableName: "user",
    timestamps: false,
  });
};
