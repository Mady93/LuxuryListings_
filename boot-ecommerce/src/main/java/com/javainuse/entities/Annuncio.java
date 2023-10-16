package com.javainuse.entities;

import java.util.Date;

import javax.persistence.Column;
//import javax.persistence.Embedded;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.Lob;
import javax.persistence.ManyToOne;
import javax.persistence.NamedQuery;
import javax.persistence.OneToOne;
import javax.persistence.Table;
//import javax.validation.ValidationException;
//import javax.validation.constraints.Email;
//import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;

import com.fasterxml.jackson.annotation.JsonProperty;
//import com.javainuse.embleddable.TitoloAnnuncio;
import com.javainuse.enums.StatoAnnuncio;
import com.javainuse.enums.TipoAnnunci;

import org.hibernate.annotations.Generated;
import org.hibernate.annotations.GenerationTime;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import org.hibernate.annotations.ColumnDefault;

import javax.persistence.Temporal;
import javax.persistence.TemporalType;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;


@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
@NamedQuery(name = "Annuncio.findByNotDeleted", query = "SELECT c FROM Annuncio c WHERE c.isActive is true")
@NamedQuery(name = "Annuncio.countByNotDeleted", query = "SELECT count(c) FROM Annuncio c WHERE c.isActive is true")
@NamedQuery(name = "Annuncio.findByIdByNotDeleted", query = "SELECT c FROM Annuncio c WHERE c.id = :annuncioId AND c.isActive is true")
@NamedQuery(name = "Annuncio.findByDeleted", query = "SELECT c FROM Annuncio c WHERE c.isActive is false")
@NamedQuery(name = "Annuncio.countByDeleted", query = "SELECT count(c) FROM Annuncio c WHERE c.isActive is false") 
@NamedQuery(name = "Annuncio.findByNotDeletedList", query = "SELECT c FROM Annuncio c WHERE c.isActive is true")
@Entity
@Table(name = "annuncio")
public class Annuncio {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	//@Embedded
	//@NotNull(message = "Title cannot be null")
	@Column(name = "titolo")
	private String titolo;
	//private TitoloAnnuncio titolo;
	
	@Lob
    @Column(name = "descrizione", columnDefinition = "TEXT")
    private String descrizione;
	
	//@NotNull(message = "State must not be null")
	@Enumerated(EnumType.STRING)
    @Column(name = "stato")
    private StatoAnnuncio stato;
	
	@Temporal(TemporalType.TIMESTAMP)
	@Generated(GenerationTime.INSERT)
	@ColumnDefault("CURRENT_TIMESTAMP")
	@Column(name = "inserzione", nullable = false, updatable = false)
	private Date inserzione;
	
	//@NotNull(message = "Type must not be null")
	@Enumerated(EnumType.STRING)
    @Column(name = "annuncio_type")
    private TipoAnnunci type;
	
	@Temporal(TemporalType.TIMESTAMP)
	@Generated(GenerationTime.INSERT)
	@ColumnDefault("CURRENT_TIMESTAMP")
	@Column(name = "rinnovo", nullable = false, updatable = false)
	private Date rinnovo;
	
    @Column(name = "agenzia")
    private boolean agenzia;
	
	@Column(name = "nome_agenzia")
	private String nome_agenzia;
	
	@Column(name = "percentuale_agenzia")
	private int percentuale_agenzia;
	
	@Lob
    @Column(name = "url_agenzia", columnDefinition = "TEXT")
	private String url_agenzia;
	
	//@NotNull(message = "Name contact cannot be null")
	@Column(name = "nome_contatto")
	@Pattern(regexp = "^[A-Za-zà-ù][A-Za-zà-ù.\\s]*$")
	private String nome_contatto;
	
	@Column(name = "numero_telefono")
	private String numero_telefono;
	
	//@NotNull(message = "Email cannot be null")
	@Pattern(regexp = "[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\." + "[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@"
			+ "(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9]"
			+ "(?:[A-Za-z0-9-]*[A-Za-z0-9])?", message = "Email format not valid")
	@Column(name = "email_contatto")
	private String email_contatto;
	
	//@NotNull(message="Deposit cannot be null")
	@Column(name = "deposito", precision = 7, scale = 2)
	private double deposito;

	@Column(name="cauzione", precision = 7, scale = 2)
	private double cauzione;

	@Column(name = "isActive")
	private boolean isActive;
	
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "creato_da", referencedColumnName = "id", nullable = false)
	@OnDelete(action = OnDeleteAction.CASCADE)
	private User creato_da;
	
	
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "categoria", referencedColumnName = "id", nullable = false)
	@OnDelete(action = OnDeleteAction.CASCADE)
	private Categoria categoria;
	
	//@JsonBackReference
	@OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "immobile", referencedColumnName = "id")
    private Immobile immobile;
	 
	@Lob
	@Column(name = "img_logo")
	private byte[] img_logo;
	
	public Annuncio(User creato_da,Categoria categoria,Immobile immobile){
		this.creato_da = creato_da;
		this.categoria = categoria;
		this.immobile = immobile;
		this.isActive = true;
	}
	
	
	 public Annuncio(
			String titolo,
			String descrizione,
			StatoAnnuncio stato,
			TipoAnnunci type,
			boolean agenzia,
			String nome_agenzia,
			int percentuale_agenzia,
			String url_agenzia,
			String nome_contatto,
			String numero_telefono,
			String email_contatto,
			byte[] img_logo,
			double deposito,
			User creato_da,
			Categoria categoria,
			Immobile immobile) {
		
		this.titolo = titolo;
		this.descrizione = descrizione;
		this.stato = stato;
		this.inserzione = new Date();
		this.type = type;
		this.rinnovo = new Date();
		this.agenzia = agenzia;
		this.nome_agenzia = nome_agenzia;
		this.percentuale_agenzia = percentuale_agenzia;
		this.url_agenzia = url_agenzia;
		this.nome_contatto = nome_contatto;
		this.numero_telefono = numero_telefono;
		this.email_contatto = email_contatto;
		this.img_logo = img_logo;
		this.deposito = deposito;
		this.isActive = true;
		this.creato_da = creato_da;
		this.categoria = categoria;
		this.immobile = immobile;
	}
	
	
	@JsonProperty("isActive")
	boolean getIsActive() {
		return this.isActive;
	}
	

	public void setCreato_da(User user) {
		this.creato_da = user;
	}

	public void setCategoria(Categoria categoria) {
		this.categoria = categoria;
	}

	public void setImmobile(Immobile immobile) {
		this.immobile = immobile;
	}

	public boolean getAgenzia() {
		return agenzia;
	}

	public void setAgenzia(boolean agenzia){
		this.agenzia = agenzia;
	}

}
