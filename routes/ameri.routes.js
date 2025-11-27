import { Router } from "express";
import { getAllAmeri, postAmeri, putAmeri, deleteAmeri } from "../controllers/ameri.controller.js";

const router = Router();

router.get("/", getAllAmeri);
router.post("/", postAmeri);
router.put("/:id", putAmeri);
router.delete("/:id", deleteAmeri);

export default router;
