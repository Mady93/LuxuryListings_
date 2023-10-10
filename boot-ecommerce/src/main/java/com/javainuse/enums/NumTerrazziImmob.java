package com.javainuse.enums;

public enum NumTerrazziImmob {
ZERO,
UNO,
DUE,
TRE,
QUATRO,
PIU_DI_QUATRO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
