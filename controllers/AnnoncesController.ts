import { Controller } from "../libs/Controller";
import { annonces } from "../data/data";

export class AnnoncesController extends Controller {
   
    getAllAnnonces() {
        // console.log(annonces)
        this.response.render("pages/browse", {
            annonces: annonces,
        });
    }
}