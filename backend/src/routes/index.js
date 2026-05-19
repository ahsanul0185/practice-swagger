import express from "express"
import medicinesRouter from "./medicineRoutes.js";
import networkTestRoutes from "./networkTestRoutes.js";


const rootRouter = express.Router();

rootRouter.use("/medicines", medicinesRouter);
rootRouter.use("/docker", networkTestRoutes);

export default rootRouter;