import { Controller } from "../libs/Controller";
import { annonces } from "../data/data"

export class GlobalController extends Controller{

    public homepage(){
        console.log('test')
        this.response.render("pages/home", 
            { annonces }
        );
    }
}