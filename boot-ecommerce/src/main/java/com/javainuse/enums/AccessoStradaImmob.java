package com.javainuse.enums;

public enum AccessoStradaImmob {
ASFALTATO,
STERRATO,
NON_PRESENTE;

public String getFormattedName() {
	return this.toString().toLowerCase().replaceAll("_", " ");
}
}
