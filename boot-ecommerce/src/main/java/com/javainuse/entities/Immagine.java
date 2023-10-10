package com.javainuse.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.Lob;
import javax.persistence.ManyToOne;
import javax.persistence.NamedQuery;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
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
@NamedQuery(name = "Immagine.countByNotDeleted", query = "SELECT count(i) FROM Immagine i WHERE i.isActive is true")
@NamedQuery(name = "Immagine.findByNotDeleted", query = "SELECT i FROM Immagine i WHERE i.isActive is true")
@NamedQuery(name = "Immagine.countByDeleted", query = "SELECT count(i) FROM Immagine i WHERE i.isActive is false") 
@NamedQuery(name = "Immagine.findByDeleted", query = "SELECT i FROM Immagine i WHERE i.isActive is false")
@NamedQuery(name = "Immagine.findByIdByNotDeleted", query = "SELECT i FROM Immagine i WHERE i.id = :id AND i.isActive is true")
@NamedQuery(name = "Immagine.findByNotDeletedList", query = "SELECT i FROM Immagine i WHERE i.isActive is true")
@Entity
@Table(name = "immagine")
public class Immagine {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@Lob
	@NotNull(message = "Immage cannot be null")
	@Column(name = "pic_byte")
	private byte[] picByte;
    
	
	//@JoinColumn(name = "entity1_id")
    @ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "immobile", referencedColumnName = "id", nullable = false)
	@OnDelete(action = OnDeleteAction.CASCADE)
	@JsonIgnoreProperties("immagini")
	private Immobile immobile;
	
	@Column(name = "isActive")
	private boolean isActive;

	public Immagine(byte[] picByte, Immobile immobile) {
	    this.picByte = picByte;
	    setImmobile(immobile);
	    this.isActive = true;
	}
	
	
	public void setImmobile(Immobile immobile) {
		this.immobile = immobile;
		if (immobile != null) {
			this.immobile.addImmagine(this);
		}
	}

	
	@JsonProperty("isActive")
	boolean getIsActive() {
		return this.isActive;
	}



	public byte[] getPicByte() {
		return this.picByte;
	}

	public void setPicByte(byte[] picByte) {
		this.picByte = picByte;
	}



}
