import { Router } from "express";
import { AnnoncesController } from "../controllers/AnnoncesController.ts";

const annonceRouter = Router();

annonceRouter.get("/", (req, res) => {
  new AnnoncesController(req, res).getAllAnnonces();
});

export default annonceRouter;