package com.javainuse.enums;

public enum NumPianoImmob {
INTERRATO,
SEMITERRATO,
TERRA,
UNO,
DUE,
TRE,
QUATRO,
CINQUE,
SEI,
SETTE,
OTTO,
NOVE,
DIECI,
PIU_DI_DIECI,
ATTICO,
ALTRO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
