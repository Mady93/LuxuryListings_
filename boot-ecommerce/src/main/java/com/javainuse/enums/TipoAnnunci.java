package com.javainuse.enums;

public enum TipoAnnunci {
AFFITTO,
VENDITA,
ASTA;
	
	public String getFormattedName() {
		return this.toString().toLowerCase();
	}
}
