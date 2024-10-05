import { Categoria } from "./categoria";
import { Immobile } from "./immobile";
import { User } from "./user";

export class Annuncio {

    id: number;
    titolo: string;
    descrizione: string;
    stato: string;
    inserzione: Date;
    type: String;
    rinnovo: Date;
    agenzia: boolean;
    nome_agenzia: string;
    percentuale_agenzia: number;
    url_agenzia: string;
    //nome_contatto: string;
    //numero_telefono: string;
    //email_contatto: string;
    deposito: number;
    cauzione: number;
    isActive: boolean;
    creato_da: User;
    categoria: Categoria;
    immobile: Immobile;
    img_logo: string;
    
}