import { Router } from "express";
import { serviceOrdersController } from "./service-orders.controller";
import { authMiddleware } from "../../middlewares/authMiddleware";

const router = Router();

router.use(authMiddleware);

router.get("/", serviceOrdersController.getAll);
router.post("/", serviceOrdersController.create);
router.put("/:id", serviceOrdersController.update);
router.delete("/:id", serviceOrdersController.delete);

export default router;