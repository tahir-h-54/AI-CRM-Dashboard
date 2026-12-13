import {Router} from "express";
import {register, login, getMe, updateProlife,} from "../controllers/auth.controller";
import {protect} from "../middleware/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/me", protect, getMe);
router.post("/profile", protect, updateProlife);

export default router;