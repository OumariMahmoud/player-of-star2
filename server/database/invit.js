import { DataTypes } from "sequelize";

export default (sequelize) => {
  return sequelize.define("Invit", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(45), allowNull: false },
    User_id: { type: DataTypes.INTEGER, allowNull: false },
    User_Invit: { type: DataTypes.INTEGER, allowNull: false },
  }, {
    tableName: "Invit",
    timestamps: false,
  });
};
