package com.javainuse.enums;

public enum StatoAnnuncio {
	ATTIVO,
	SOSPESO,
	CHIUSO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase();
	}
}
