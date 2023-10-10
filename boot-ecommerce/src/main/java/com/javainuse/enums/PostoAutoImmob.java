package com.javainuse.enums;

public enum PostoAutoImmob {
SI_COPERTO,
SI_SCOPERTO,
NO;
	
	public String getFormattedName() {
		return this.toString().toLowerCase().replaceAll("_", " ");
	}
}
