import { Router } from "express";
import ameriRoutes from "./ameri.routes.js";

const indexRoutes = Router();

indexRoutes.use("/ameri", ameriRoutes);

export default indexRoutes;
