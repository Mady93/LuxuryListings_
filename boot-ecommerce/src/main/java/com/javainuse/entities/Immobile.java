package com.javainuse.entities;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.CascadeType;
import javax.persistence.Column;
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
import javax.persistence.OneToMany;
import javax.persistence.OneToOne;
import javax.persistence.Table;
//import javax.validation.constraints.NotNull;

import org.hibernate.annotations.LazyToOne;
import org.hibernate.annotations.LazyToOneOption;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.javainuse.enums.AccessoStradaImmob;
import com.javainuse.enums.ArredatoImmob;
import com.javainuse.enums.ClasseEnergeticaImmob;
import com.javainuse.enums.DislivelloImmob;
import com.javainuse.enums.DisponibilitaImmob;
import com.javainuse.enums.DisposizioneInterniImmob;
import com.javainuse.enums.NumPianoImmob;
import com.javainuse.enums.NumTerrazziImmob;
import com.javainuse.enums.PostoAutoImmob;
import com.javainuse.enums.QualificaUrbanisticaImmob;
import com.javainuse.enums.RiscaldamentoImmob;
import com.javainuse.enums.TipoCampateImmob;
import com.javainuse.enums.UltimaAttivitaImmob;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@AllArgsConstructor
@NoArgsConstructor
@ToString
@NamedQuery(name = "Immobile.findByNotDeleted", query = "SELECT c FROM Immobile c WHERE c.isActive is true")
@NamedQuery(name = "Immobile.countByNotDeleted", query = "SELECT count(c) FROM Immobile c WHERE c.isActive is true")
@NamedQuery(name = "Immobile.findByIdByNotDeleted", query = "SELECT c FROM Immobile c WHERE c.id = :immobileId AND c.isActive is true")
@NamedQuery(name = "Immobile.findByDeleted", query = "SELECT c FROM Immobile c WHERE c.isActive is false")
@NamedQuery(name = "Immobile.countByDeleted", query = "SELECT count(c) FROM Immobile c WHERE c.isActive is false") 
@NamedQuery(name = "Immobile.findByNotDeletedList", query = "SELECT c FROM Immobile c WHERE c.isActive is true")
@Entity
@EqualsAndHashCode(exclude="annuncio")
@Table(name = "immobile")
public class Immobile {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	//@NotNull(message = "Surface cannot be null")
	@Column(name = "superficie")
	private int superficie;

	//@NotNull(message = "Surface type cannot be null")
	@Column(name = "type_superficie")
	private String type_superficie; // m^2, sq ft, ecc


	

	@Column(name = "prezzo", precision = 10, scale = 2)
	private double prezzo;

	//@NotNull(message = "Availability must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "disponibilita")
	private DisponibilitaImmob disponibilita;

	// @NotNull(message = "Energy class must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "classe_energetica")
	private ClasseEnergeticaImmob classe_energetica;


	@Column(name = "residenziale")
	private boolean residenziale;

	// @NotNull(message = "Floor number must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "num_piano")
	private NumPianoImmob num_piano;

	@Column(name = "ascensore")
	private boolean ascensore;

	@Column(name = "tot_piani")
	private int tot_piani;

	@Column(name = "anno_costruzione")
	private String anno_costruzione;

	@Column(name = "num_vani")
	private int num_vani;

	// residenziali
	// appartamento
	// attico-mansarda
	// @NotNull(message = "Furnished must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "arredato")
	private ArredatoImmob arredato;

	@Column(name = "spese_condominio", precision = 7, scale = 2)
	private double spese_condominio;

	@Column(name = "cucina_abitabile")
	private boolean cucina_abitabile;

	@Column(name = "cucinotto")
	private boolean cucinotto;

	@Column(name = "cucina_vista")
	private boolean cucina_vista;

	@Column(name = "num_camere")
	private int num_camere;

	@Column(name = "num_bagni")
	private int num_bagni;


	
	// @NotNull(message = "The number of terraces must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "num_terrazzi")
	private NumTerrazziImmob num_terrazzi;

	// @NotNull(message = "Heating system must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "riscaldamento")
	private RiscaldamentoImmob riscaldamento;


	@Column(name = "climatizzazione")
	private boolean climatizzazione;

	@Column(name = "studiolo")
	private boolean studiolo;

	@Column(name = "ripostiglio")
	private boolean ripostiglio;

	@Column(name = "cantina")
	private boolean cantina;

	@Column(name = "garage")
	private boolean garage;

	// @NotNull(message = "Parking space must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = " posto_auto")
	private PostoAutoImmob posto_auto;


	
	// casa indipendente, villa, villetta
	// in quante unità divisa abitazione
	@Column(name = "unita_abitatitive")
	private int unita_abitatitive;

	// commerciali
	@Column(name = "bagno_disabili")
	private int bagno_disabili;

	
	// locale commerciale
	@Column(name = "altezza_soffitti", precision = 10, scale = 2)
	private double altezza_soffitti;

	
	@Column(name = "num_vetrine_strada")
	private int num_vetrine_strada;

	@Column(name = "metri_vetrine_lineari")
	private int metri_vetrine_lineari;

	// ultima attività svolta nell'immobile
	// @NotNull(message = "The last activity conducted in the property must not be
	// null")
	@Enumerated(EnumType.STRING)
	@Column(name = "ultima_attivita")
	private UltimaAttivitaImmob ultima_attivita;

	//@NotNull(message = "Cadastral data must not be null")
	@Lob
	@Column(name = "dati_catastali", columnDefinition = "TEXT")
	private String dati_catastali;

	// garage
	@Column(name = "capienza_auto")
	private int capienza_auto;

	@Column(name = "capienza_moto")
	private int capienza_moto;

	@Column(name = "larghezza_porta")
	private int larghezza_porta;

	// ufficio, studio
	// @NotNull(message = "Internal layout must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "disposizione_interni")
	private DisposizioneInterniImmob disposizione_interni;

	// capannone
	@Column(name = "num_campate")
	private int num_campate;

	// @NotNull(message = "Type of bays in the property must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "tipo_campate")
	private TipoCampateImmob tipo_campate;

	@Column(name = "altezza_capannone", precision = 10, scale = 2)
	private double altezza_capannone;

	@Column(name = "altezza_sottotrave", precision = 10, scale = 2)
	private double altezza_sottotrave;

	// terreno agricolo
	// terreno edificabile
	// @NotNull(message = "Elevation change must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "dislivello")
	private DislivelloImmob dislivello;

	// @NotNull(message = "Road access must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "accesso_strada")
	private AccessoStradaImmob accesso_strada;

	// edificabile
	@Column(name = "altezza_edificabile", precision = 10, scale = 2)
	private double altezza_edificabile;

	@Column(name = "area_edificabile", precision = 10, scale = 2)
	private double area_edificabile;

	// @NotNull(message = "Urban planning qualifications must not be null")
	@Enumerated(EnumType.STRING)
	@Column(name = "qualifica_urbanistica")
	private QualificaUrbanisticaImmob qualifica_urbanistica;

	@Column(name = "isActive")
	private boolean isActive;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "indirizzo", referencedColumnName = "id", nullable = false)
	@OnDelete(action = OnDeleteAction.CASCADE)
	private Indirizzo indirizzo;

	//@JsonIgnore
	@JsonIgnoreProperties("immobile")
	@OneToOne(mappedBy = "immobile", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
	@LazyToOne(LazyToOneOption.NO_PROXY)
	private Annuncio annuncio;

	//@JsonIgnore
	@JsonIgnoreProperties("immobile")
	@OneToMany(mappedBy = "immobile", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
	@LazyToOne(LazyToOneOption.NO_PROXY)
	private List<Immagine> immagini = new ArrayList<>();

	 public Immobile(int superficie,
			String type_superficie, 
			double prezzo,
			DisponibilitaImmob disponibilita,
			ClasseEnergeticaImmob classe_energetica,
			boolean residenziale, 
			boolean Active, 
			Indirizzo indirizzo,
			NumPianoImmob num_piano, 
			boolean ascensore, 
			int tot_piani, 
			String anno_costruzione, 
			int num_vani, 
			ArredatoImmob arredato,
			double spese_condominio, 
			boolean cucina_abitabile, 
			boolean cucinotto, 
			boolean cucina_vista, 
			int num_camere,
			int num_bagni, 
			NumTerrazziImmob num_terrazzi, 
			RiscaldamentoImmob riscaldamento, 
			boolean climatizzazione,
			boolean studiolo, 
			boolean ripostiglio, 
			boolean cantina, 
			boolean garage, 
			PostoAutoImmob posto_auto, 
			int unita_abitatitive,
			int bagno_disabili, 
			double altezza_soffitti, 
			int num_vetrine_strada, 
			int metri_vetrine_lineari,
			UltimaAttivitaImmob ultima_attivita,
			String dati_catastali, 
			int capienza_auto,
			int capienza_moto, 
			int larghezza_porta, 
			DisposizioneInterniImmob disposizione_interni, 
			int num_campate,
			TipoCampateImmob tipo_campate, 
			double altezza_capannone, 
			double altezza_sottotrave,
			DislivelloImmob dislivello, 
			AccessoStradaImmob accesso_strada, 
			double altezza_edificabile,
			double area_edificabile, 
			QualificaUrbanisticaImmob qualifica_urbanistica) {
		
		this.superficie = superficie;
		this.type_superficie = type_superficie;
		this.prezzo = prezzo;
		this.disponibilita = disponibilita;
		this.classe_energetica = classe_energetica;
		this.residenziale = residenziale;
		this.indirizzo = indirizzo;
		this.num_piano = num_piano;
		this.ascensore = ascensore;
		this.tot_piani = tot_piani;
		this.anno_costruzione = anno_costruzione;
		this.num_vani = num_vani;
		this.arredato = arredato;
		this.spese_condominio = spese_condominio;
		this.cucina_abitabile = cucina_abitabile;
		this.cucinotto = cucinotto;
		this.cucina_vista = cucina_vista;
		this.num_camere = num_camere;
		this.num_bagni = num_bagni;
		this.num_terrazzi = num_terrazzi;
		this.riscaldamento = riscaldamento;
		this.climatizzazione = climatizzazione;
		this.studiolo = studiolo;
		this.ripostiglio = ripostiglio;
		this.cantina = cantina;
		this.garage = garage;
		this.posto_auto = posto_auto;
		this.unita_abitatitive = unita_abitatitive;
		this.bagno_disabili = bagno_disabili;
		this.altezza_soffitti = altezza_soffitti;
		this.num_vetrine_strada = num_vetrine_strada;
		this.metri_vetrine_lineari = metri_vetrine_lineari;
		this.ultima_attivita = ultima_attivita;
		this.dati_catastali = dati_catastali;
		this.capienza_auto = capienza_auto;
		this.capienza_moto = capienza_moto;
		this.larghezza_porta = larghezza_porta;
		this.disposizione_interni = disposizione_interni;
		this.num_campate = num_campate;
		this.tipo_campate = tipo_campate;
		this.altezza_capannone = altezza_capannone;
		this.altezza_sottotrave = altezza_sottotrave;
		this.dislivello = dislivello;
		this.accesso_strada = accesso_strada;
		this.altezza_edificabile = altezza_edificabile;
		this.area_edificabile = area_edificabile;
		this.qualifica_urbanistica = qualifica_urbanistica;
		this.isActive = true;
	}
	 

	 public Immobile(Indirizzo indirizzo){
		this.indirizzo = indirizzo;
		this.isActive = true;
		
	 }
	 
 
	@JsonProperty("isActive")
	boolean getIsActive() {
		return this.isActive;
	}

	public void addImmagine(Immagine immagine) {
        immagini.add(immagine);
    }
	


 public boolean getResidenziale(){
	return residenziale;
 }

 public void setResidenziale(boolean residenziale){
	this.residenziale = residenziale;
 }

 public boolean getAscensore(){
	return ascensore;
 }

 public void setAscensore(boolean ascensore){
	this.ascensore = ascensore;
 }

 public boolean getCucina_abitabile(){
	return cucina_abitabile;
 }

 public void setCucina_abitabile(boolean cucina_abitabile){
	this.cucina_abitabile = cucina_abitabile;
 }

public boolean getCucinotto(){
	return cucinotto;
 }

 public void setCucinotto(boolean cucinotto){
	this.cucinotto = cucinotto;
 }

  public boolean getCucina_vista(){
	return cucina_vista;
 }

 public void setCucina_vista(boolean cucina_vista){
	this.cucina_vista = cucina_vista;
 }

 public boolean getClimatizzazione(){
	return climatizzazione;
 }

 public void setClimatizzazione(boolean climatizzazione){
	this.climatizzazione = climatizzazione;
 }

 public boolean getStudiolo(){
	return studiolo;
 }

 public void setStudiolo(boolean studiolo){
	this.studiolo = studiolo;
 }

 
 public boolean getRipostiglio(){
	return ripostiglio;
 }

 public void setRipostiglio(boolean ripostiglio){
	this.ripostiglio = ripostiglio;
 }

 public boolean getCantina(){
	return cantina;
 }

 public void setCantina(boolean cantina){
	this.cantina = cantina;
 }

 public boolean getGarage(){
	return garage;
 }

 public void setGarage(boolean garage){
	this.garage = garage;
 }

}
