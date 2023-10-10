package com.javainuse.enums;

public enum ArredatoImmob {
SI,
NO,
PARZIALMENTE;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
