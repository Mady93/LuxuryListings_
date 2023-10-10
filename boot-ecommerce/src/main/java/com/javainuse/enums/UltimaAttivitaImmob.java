package com.javainuse.enums;

public enum UltimaAttivitaImmob {
	
	UFFICIO,
	NEGOZIO_AL_DETTAGLIO,
	RISTORANTE,
	BAR_PUB,
	MAGAZZINO,
	SPAZIO_POLIFUNZIONALE,
	STUDIO_MEDICO,
	CENTRO_FITNESS,
	NEGOZIO_ALIMENTARI,
	SALA_RICEVIMENTI,
	ALTRO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
