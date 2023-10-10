package com.javainuse.enums;

public enum DisposizioneInterniImmob {
OPEN_SPACE,
DIVISI_DA_PARETI;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
