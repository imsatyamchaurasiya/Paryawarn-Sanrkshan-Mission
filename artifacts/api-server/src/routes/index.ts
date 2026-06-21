import { Router, type IRouter } from "express";
import healthRouter from "./health";
import registrationsRouter from "./registrations";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use(registrationsRouter);
router.use(contactRouter);

export default router;
