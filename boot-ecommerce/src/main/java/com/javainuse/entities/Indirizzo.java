package com.javainuse.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.NamedQuery;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Getter
@Setter
@NamedQuery(name = "Indirizzo.countByNotDeleted", query = "SELECT count(i) FROM Indirizzo i WHERE i.isActive is true")
@NamedQuery(name = "Indirizzo.findByNotDeleted", query = "SELECT i FROM Indirizzo i WHERE i.isActive is true")
@NamedQuery(name = "Indirizzo.countByDeleted", query = "SELECT count(i) FROM Indirizzo i WHERE i.isActive is false") 
@NamedQuery(name = "Indirizzo.findByDeleted", query = "SELECT i FROM Indirizzo i WHERE i.isActive is false")
@NamedQuery(name = "Indirizzo.findByIdByNotDeleted", query = "SELECT i FROM Indirizzo i WHERE i.id = :id AND i.isActive is true")
@NamedQuery(name = "Indirizzo.findByNotDeletedList", query = "SELECT i FROM Indirizzo i WHERE i.isActive is true")
@Entity
@Table(name = "indirizzo")
public class Indirizzo {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@NotNull(message = "Street cannot be null")
	@Pattern(regexp = "^[A-Za-z][A-Za-z\\s]*$", message = "Street format not valid")
	@Column(name = "via")
	private String via;
	
	@NotNull(message = "Street number cannot be null")
	@Pattern(regexp = "^.{1,4}$", message = "Street number must be between 1 and 4 characters")
	@Column(name = "civico")
	private String civico;
	
	@NotNull(message = "Province cannot be null")
	@Pattern(regexp = "^[A-Z]{2}$", message = "Province format not valid")
	@Column(name = "provincia")
	private String provincia;
	
	@NotNull(message = "Region cannot be null")
	@Pattern(regexp = "^[A-Za-zà-ù][A-Za-zà-ù.\\s]*$", message = "Region format not valid")
	@Column(name = "regione")
	private String regione;
	
	@NotNull(message = "ZIP code cannot be null")
	@Pattern(regexp = "^.{5}$", message = "ZIP code must have 5 characters")
	@Column(name = "cap")
	private String cap;
	
	@NotNull(message = "City cannot be null")
	@Pattern(regexp = "^[A-Za-zà-ù][A-Za-zà-ù.\\s]*$", message = "City format not valid")
	@Column(name = "citta")
	private String citta;

	@Column(name = "latitudine")
	private double latitudine;

	@Column(name = "longitudine")
	private double longitudine;
	
	@Column(name = "isActive")
	private boolean isActive;
	
	public Indirizzo(String via, String civico,String cap,String regione, String provincia, String citta,double latitudine,double longitudine) {
    	this.via = via;
    	this.civico = civico;
    	this.cap = cap;
    	this.regione = regione;
    	this.provincia = provincia;
    	this.citta = citta;
		this.longitudine = longitudine;
		this.latitudine = latitudine;
    	this.isActive = true;
    }
	
	@JsonProperty("isActive")
	boolean getIsActive() {
		return this.isActive;
	}



}
