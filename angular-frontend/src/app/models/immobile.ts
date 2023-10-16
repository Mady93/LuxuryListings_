import { Annuncio } from './annuncio';
import { Immagine } from './immagine';
import { Indirizzo } from './indirizzo';

export class Immobile {

id?: number;
superficie?: number;
type_superficie?: string;
prezzo?: number;
disponibilita?: string;
classe_energetica?: string;
residenziale?: boolean;
num_piano?: string;
ascensore?: boolean;
tot_piani?: number;
anno_costruzione?: number;
num_vani?: number;
arredato?: string;
spese_condominio?: number;
cucina_abitabile?: boolean;
cucinotto?: boolean;
cucina_vista?: boolean;
num_camere?: number;
num_bagni?: number;
num_terrazzi?: string;
riscaldamento?: string;
climatizzazione?: boolean;
studiolo?: boolean;
ripostiglio?: boolean;
cantina?: boolean;
garage?: boolean;
posto_auto?: string;
unita_abitatitive?: number;
bagno_disabili?: number;
altezza_soffitti?: number;
num_vetrine_strada?: number;
metri_vetrine_lineari?: number;
ultima_attivita?: string;
dati_catastali?: string;
capienza_auto?: number;
capienza_moto?: number;
larghezza_porta?: number;
//ufficio, studio
disposizione_interni?: string;
// cappannone
num_campate?: number;
tipo_campate?: string;
altezza_sottotrave?: number;
// terreno agricolo, terreno edificabile
dislivello?: string;
accesso_strada?: string;
altezza_edificabile?: number;
area_edificabile?: number;
qualifica_urbanistica?: string;
isActive?: boolean;
indirizzo?: Indirizzo;
annuncio?: Annuncio;
immagini: Immagine[];

}