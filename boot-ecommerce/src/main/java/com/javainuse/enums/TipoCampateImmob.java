package com.javainuse.enums;

public enum TipoCampateImmob {
CON_PILASTRI,
SENZA_PILASTRI;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
