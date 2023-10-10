package com.javainuse.repositories;


import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import com.javainuse.entities.Indirizzo;
import org.springframework.stereotype.Repository;

@Repository
public interface IndirizzoRepository extends JpaRepository<Indirizzo, Long>{

    Long countByNotDeleted();
    Page<Indirizzo> findByNotDeleted(Pageable pageable);

    Long countByDeleted();
    Page<Indirizzo> findByDeleted(Pageable pageable);

    Optional<Indirizzo> findByIdByNotDeleted(Long id);

    List<Indirizzo> findByNotDeletedList();
}
