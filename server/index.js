import express from "express";
import cors from "cors";
import { sequelize } from "./database/index.js";
const App = express();
const port = 497;
App.use(cors());
App.use(express.json())
import ShopRouter from "./routers/Shop.router.js";
import UserRouter from "./routers/User.router.js";
App.use("/api/Shop", ShopRouter);
App.use("/api/Users", UserRouter);
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected!");
    await sequelize.sync({ alter: true }); 
    console.log("✅ All models synchronized!");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
})();
App.listen(port,"0.0.0.0", () => {
  console.log(`app listening on http://127.0.0.1:${port}`);
});
