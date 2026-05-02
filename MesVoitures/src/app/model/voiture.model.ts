import { Marque } from "./marque.model";
import { Image } from "./Image.model";

export class Voiture {
    idVoiture?: number;
    modele?: string;
    nomModel?: string;
    nomModele?: string;
    dateFabrication?: Date;
    couleur?: string;
    typeCarburant?: string;
    boiteVitesse?: string;
    prix?: number;
    prixVoiture?: number;
    Marque?: Marque;
    marque?: Marque;
    image!: Image;
    imageStr!: string;
    images!: Image[];


}