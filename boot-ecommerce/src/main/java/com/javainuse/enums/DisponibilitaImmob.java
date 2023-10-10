package com.javainuse.enums;

public enum DisponibilitaImmob {
LIBERO,
OCCUPATO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
