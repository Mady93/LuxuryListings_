package com.javainuse.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import com.javainuse.entities.Immagine;
import org.springframework.stereotype.Repository;

@Repository
public interface ImmagineRepository extends JpaRepository<Immagine, Long>{


    Page<Immagine> findByNotDeleted(Pageable pageable);

    Long countByDeleted();

    Long countByNotDeleted();

    Page<Immagine> findByDeleted(Pageable pageable);

    Optional<Immagine> findByIdByNotDeleted(Long id);

    List<Immagine> findByNotDeletedList();

    
}
