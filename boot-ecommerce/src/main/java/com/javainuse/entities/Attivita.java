package com.javainuse.entities;
import java.sql.Timestamp;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.NamedQuery;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import javax.validation.constraints.Pattern;

import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.Generated;
import org.hibernate.annotations.GenerationTime;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
@NamedQuery(name = "Attivita.findByDeleted", query = "SELECT a FROM Attivita a WHERE a.isActive is false")
@NamedQuery(name = "Attivita.findByNotDeleted", query = "SELECT a FROM Attivita a WHERE a.isActive is true")
@NamedQuery(name = "Attivita.findByIdByNotDeleted", query = "SELECT a FROM Attivita a WHERE a.id = :attivitaId AND a.isActive is true")
@NamedQuery(name = "Attivita.findByNotDeletedAndByUserIdList", query = "SELECT a FROM Attivita a WHERE a.inserzionista.id =:userId AND a.isActive is true AND a.richiesta = 'Appuntamento'")
@Entity
@Table(name = "attivita")
public class Attivita {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "inserzionista", referencedColumnName = "id", nullable = false)
	@OnDelete(action = OnDeleteAction.CASCADE)
	private User inserzionista;
	
	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "inserzione", referencedColumnName = "id", nullable = false)
	@OnDelete(action = OnDeleteAction.CASCADE)
	private Annuncio inserzione;

	@Pattern(regexp = "[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\." + "[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@"
			+ "(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9]"
			+ "(?:[A-Za-z0-9-]*[A-Za-z0-9])?", message = "Email format not valid")
	@Column(name = "email_mittente")
	private String email_mittente;

	@Pattern(regexp = "^[0-9]{10}$", message = "Phone format not valid")
	@Column(name = "telefono_mittente")
	private String telefono_mittente;
	
	@Column(name = "richiesta")
	@Pattern(regexp = "^[A-Za-zà-ù][A-Za-zà-ù.\\s]*$")
	private String richiesta;
	
	@Column(name = "tipo_richiesta")
	@Pattern(regexp = "^[A-Za-zà-ù][A-Za-zà-ù.\\s]*$")
	private String tipo_richiesta;
	
	@Column(name = "stato")
	@Pattern(regexp = "^[A-Za-zà-ù][A-Za-zà-ù.\\s]*$")
	private String stato;

	//@Column(name = "descrizione_breve", length = 50)
    private String descrizione_breve;

    @Column(name = "descrizione_lunga", length = 1000)
    private String descrizione_lunga;
	
	@Column(name = "data_ora_appuntamento")
	private Date data_ora_appuntamento;	

	@Temporal(TemporalType.TIMESTAMP)
	@Generated(GenerationTime.INSERT)
	@ColumnDefault("CURRENT_TIMESTAMP")
	@Column(name = "aperta_il", nullable = false, updatable = false)
    private Date aperta_il;


//@Temporal(TemporalType.TIMESTAMP)
    @Column(name = "cancellata_il")
    private Timestamp cancellata_il;
	
	@Column(name = "motivo_mancellazione", length = 200)
	private String motivo_mancellazione;
	
	
//    @Temporal(TemporalType.TIMESTAMP)
	@Column(name = "riffiutata_il")
	private Timestamp riffiutata_il;
	
	@Column(name = "motivo_riffiuto", length = 200)
	private String motivo_riffiuto;
	
	
//    @Temporal(TemporalType.TIMESTAMP)
	@Column(name = "chiusa_il")
	private Timestamp chiusa_il;

	
	@Column(name = "isActive")
	private boolean isActive;


	@JsonProperty("isActive")
	boolean getIsActive() {
		return this.isActive;
	}

	/*@PostConstruct
	void started() {
		TimeZone.setDefault(TimeZone.getTimeZone("UTC"));
	} */


	

}
