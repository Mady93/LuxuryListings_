package com.javainuse.enums;

public enum RiscaldamentoImmob {
AUTONOMO,
CENTRALIZZATO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase();
	}
}
