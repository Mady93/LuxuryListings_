package com.javainuse.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.javainuse.entities.Annuncio;
import org.springframework.stereotype.Repository;

@Repository
public interface AnnuncioRepository extends JpaRepository<Annuncio, Long>{

    Long countByNotDeleted();
    Page<Annuncio> findByNotDeleted(Pageable pageable);

    Long countByDeleted();
    Page<Annuncio> findByDeleted(Pageable pageable);

    Optional<Annuncio> findByIdByNotDeleted(Long annuncioId);

    List<Annuncio> findByNotDeletedList();
    
    List<Annuncio> findByCreato_da(Long userId);

}
