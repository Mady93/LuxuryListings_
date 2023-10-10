package com.javainuse.embleddable;

import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.Embeddable;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
//import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;

@Data
@NoArgsConstructor
@Getter
@Setter
@Embeddable
public class TitoloAnnuncio {

	//@NotNull(message = "Property type cannot be null")
	@Enumerated(EnumType.STRING)
    private String type;
	
	//@NotNull(message = "Street cannot be null")
	@Pattern(regexp = "^[A-Za-z][A-Za-z\\s]*\\(\\w+\\)$")
    private String via;
    
	//@NotNull(message = "Street number cannot be null")
    @Pattern(regexp = "^.{1,4}$", message = "Street number must be between 1 and 4 characters")
    private String numeroCivico;
    
	//@NotNull(message = "Neighborhood cannot be null")
    @Pattern(regexp = "^[A-Za-z][A-Za-z\\s]*\\(\\w+\\)$")
    private String quartiere;
    
    //@NotNull(message = "City cannot be null")
	@Pattern(regexp = "^[A-Za-zà-ù][A-Za-zà-ù.\\s]*$")
    private String citta;
    
    
    @Override
    public String toString() {
        return type + " " + via + " " + numeroCivico + ", " + quartiere + ", " + citta;
    }


	public TitoloAnnuncio(String type, String via, String numeroCivico, String quartiere, String citta) {
		
		this.type = type;
		this.via = via;
		this.numeroCivico = numeroCivico;
		this.quartiere = quartiere;
		this.citta = citta;
	}    
}
