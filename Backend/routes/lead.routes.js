import {Router} from "express";
import {getLeads, getLead, createdLead, updateLead, deleteLead, reorderLead} from "../controllers/lead.controller.js"
import {protect} from "../middleware/auth.middleware";

const router = Router();

router.use(protect);
router.patch("/reorder", reorderLeads);
router.route("/").get(getLeads).post(createdLead);
router.route("/:id").get(getLead).put(updatedLead).delete(deleteLead);

export default router;