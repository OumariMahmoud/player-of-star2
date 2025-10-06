import { DataTypes } from "sequelize";

export default (sequelize) => {
  return sequelize.define("shop", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    item: { type: DataTypes.STRING(45), allowNull: false, unique: true },
    type: { type: DataTypes.STRING(45), allowNull: false },
    prix: { type: DataTypes.STRING(45), allowNull: false },
    color: { type: DataTypes.STRING(45), allowNull: true },
    background: { type: DataTypes.STRING(45), allowNull: true },
    icon: { type: DataTypes.STRING(45)},
  }, {
    tableName: "shop",
    timestamps: false,
  });
};
