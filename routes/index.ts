import { Router } from "express";
import globalRouter from "./globalRouter";
import annonceRouter from "./annonceRouter";

// Initialiastion du router Express
const router = Router();

// On lie le router "globals" au router principale
router.use(globalRouter);

// Routes des annonces
router.use("/offers", annonceRouter);

export default router;