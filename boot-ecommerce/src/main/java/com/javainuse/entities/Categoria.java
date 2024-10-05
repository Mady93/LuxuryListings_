package com.javainuse.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.NamedQuery;
import javax.persistence.Table;
import javax.persistence.UniqueConstraint;
import javax.validation.Valid;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.AllArgsConstructor;
import lombok.ToString;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Getter
@Setter
@Valid

@NamedQuery(name = "Categoria.existsByTypeActive", query = "SELECT CASE WHEN COUNT(c) > 0 THEN true ELSE false END FROM Categoria c WHERE c.type = :type AND c.isActive = true")
@NamedQuery(name = "Categoria.findByType", query = "SELECT c FROM Categoria c WHERE c.type = :type AND c.isActive is true")
@NamedQuery(name = "Categoria.findIdByType", query = "SELECT c FROM Categoria c WHERE c.type = :c AND c.isActive is true")
@NamedQuery(name = "Categoria.findByNotDeleted", query = "SELECT c FROM Categoria c WHERE c.isActive is true")
@NamedQuery(name = "Categoria.countByNotDeleted", query = "SELECT count(c) FROM Categoria c WHERE c.isActive is true")
@NamedQuery(name = "Categoria.findByIdByNotDeleted", query = "SELECT c FROM Categoria c WHERE c.id = :categoriaId AND c.isActive is true")
@NamedQuery(name = "Categoria.findByDeleted", query = "SELECT c FROM Categoria c WHERE c.isActive is false")
@NamedQuery(name = "Categoria.countByDeleted", query = "SELECT count(c) FROM Categoria c WHERE c.isActive is false") 
@NamedQuery(name = "Categoria.findByNotDeletedList", query = "SELECT c FROM Categoria c WHERE c.isActive is true")
@Entity
public class Categoria {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@NotNull(message = "Type must not be null")
	//@NotBlank(message = "Type must not be blank")
    @Column(name = "type", unique = true)
    private String type;
	
	@Column(name = "isActive")
	private boolean isActive;
	
	public Categoria(String type) {
		this.type = type;
		this.isActive = true;
	}
	
	@JsonProperty("isActive")
	boolean getIsActive() {
		return this.isActive;
	}


	

}
