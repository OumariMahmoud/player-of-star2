import { DataTypes } from "sequelize";

export default (sequelize) => {
  return sequelize.define("Strength", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    Strength: { type: DataTypes.INTEGER, allowNull: false },
    Attack: { type: DataTypes.INTEGER, allowNull: false },
    Defense: { type: DataTypes.INTEGER, allowNull: false },
    Health: { type: DataTypes.INTEGER, allowNull: false },
    Income: { type: DataTypes.INTEGER, allowNull: false },
    Jump: { type: DataTypes.INTEGER, allowNull: false },
    Speed: { type: DataTypes.INTEGER, allowNull: false },
    User_id: { type: DataTypes.INTEGER, allowNull: false },
  }, {
    tableName: "Strength",
    timestamps: false,
  });
};
