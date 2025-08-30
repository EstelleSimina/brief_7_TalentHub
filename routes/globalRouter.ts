import { Router } from "express";
import { GlobalController } from "../controllers/GlobalController";
import { AnnoncesController } from "../controllers/AnnoncesController";

// Initialiastion du bookRouter Express
const globalRouter = Router();

// Déclaration de la route 'homepage'
globalRouter.get("/", (request, response) => {
  const controller = new GlobalController(request, response);
  controller.homepage();
});

// Déclaration de la route 'browse' (je sais, je ne devais pas le mettre ici mais je suis déjà au bout de ma vie)
globalRouter.get("/offers", (request, response) => {
  const controller = new AnnoncesController(request, response);
  controller.getAllAnnonces();
});


export default globalRouter;