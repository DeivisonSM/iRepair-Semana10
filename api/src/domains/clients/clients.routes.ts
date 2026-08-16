import { Router } from "express";
import { clientsController } from "./clients.controller.js";
import { authMiddleware } from "../../middlewares/authMiddleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/", clientsController.getAll);
router.post("/", clientsController.create);
router.delete("/:id", clientsController.delete);

export default router;