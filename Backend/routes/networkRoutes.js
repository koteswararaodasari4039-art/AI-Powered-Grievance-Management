import express from "express";
import { getNetworkHealth, pingNetwork } from "../controllers/networkController.js";

const router = express.Router();

router.get("/health", getNetworkHealth);
router.get("/ping", pingNetwork);

export default router;

