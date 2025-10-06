import express from "express";
const Router = express.Router();
import getShopGrouped, { buyItem } from "../controllers/Shop.controller.js";
Router.get("/GetAll", getShopGrouped);
Router.post("/buy", buyItem);
export default Router;
