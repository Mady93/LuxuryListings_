package com.javainuse.enums;

public enum DislivelloImmob {
NESSUNO,
LEGGERO,
MODERATO,
FORTE;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
	
}
