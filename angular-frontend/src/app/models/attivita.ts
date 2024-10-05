import { Annuncio } from "./annuncio";
import { User } from "./user";

export class Attivita {

    id?: number;
	inserzionista?: User;
    inserzione?: Annuncio;
	email_mittente?: string;
	telefono_mittente?: string;
	richiesta?: string;
	tipo_richiesta?: string;
	stato?: string;
    descrizione_breve?: string;
    descrizione_lunga?: string;
	data_ora_appuntamento?: Date;
	aperta_il?: Date;
    cancellata_il?: Date;
	motivo_mancellazione?: string;
	riffiutata_il?: Date;
	motivo_riffiuto?: string;
    chiusa_il?: Date;

    
}