import { DataTypes } from "sequelize";

export default (sequelize) => {
  return sequelize.define("Frends", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(45), allowNull: false, unique: true },
    data: { type: DataTypes.STRING(45), allowNull: false },
  }, {
    tableName: "Frends",
    timestamps: false,
  });
};
