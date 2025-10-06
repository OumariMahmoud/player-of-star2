import { Sequelize } from "sequelize";
import UserModel from "./user.js";
import StrengthModel from "./strength.js";
import FrendsModel from "./frends.js";
import InvitModel from "./invit.js";
import ShopModel from "./shop.js";

const sequelize = new Sequelize("sofp", "root", "root", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

// Initialize models
const User = UserModel(sequelize);
const Strength = StrengthModel(sequelize);
const Frends = FrendsModel(sequelize);
const Invit = InvitModel(sequelize);
const Shop = ShopModel(sequelize);

// ---------------- Associations ----------------

// 1 Strength belongs to User
User.hasOne(Strength, { foreignKey: "User_id" });
Strength.belongsTo(User, { foreignKey: "User_id" });

// 2️ Many-to-Many between User and Frends via Frends_has_User
User.belongsToMany(Frends, { through: "Frends_has_User", foreignKey: "User_id" });
Frends.belongsToMany(User, { through: "Frends_has_User", foreignKey: "Frends_id" });

// 3️ Invit relations (two foreign keys pointing to User)
User.hasMany(Invit, { foreignKey: "User_id", as: "SentInvitations" });
User.hasMany(Invit, { foreignKey: "User_Invit", as: "ReceivedInvitations" });
Invit.belongsTo(User, { foreignKey: "User_id", as: "Sender" });
Invit.belongsTo(User, { foreignKey: "User_Invit", as: "Receiver" });

// Export models and connection
export { sequelize, User, Strength, Frends, Invit, Shop };
