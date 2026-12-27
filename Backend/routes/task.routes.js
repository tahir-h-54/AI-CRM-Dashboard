import {Router} from "express";
import {getTask, createTask, updateTask, deleteTask} from "../controllers/Task.controller.js";
import {protect} from "../middleware/auth.middleware.js";

const router = Router();
router.use(protect);

router.route("/").get(getTask).post(createTask);
router.route("/").put(updateTask).delete(deleteTask);

export default router;;