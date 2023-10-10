package com.javainuse.enums;

public enum QualificaUrbanisticaImmob {
	SINGOLA_UNITA,
	PALAZZINA,
	CONDOMINIO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
