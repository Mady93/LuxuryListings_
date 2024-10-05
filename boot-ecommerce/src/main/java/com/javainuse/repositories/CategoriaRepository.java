package com.javainuse.repositories;

import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import com.javainuse.entities.Categoria;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoriaRepository extends JpaRepository<Categoria, Long>{

    boolean existsByTypeActive(String type);

    Categoria findByType(String type);

    long countByNotDeleted();
    Page<Categoria> findByNotDeleted(Pageable pageable);

    List<Categoria> findByNotDeletedList();


    Optional<Categoria> findByIdByNotDeleted(@Param("categoriaId") Long categoriaId);

    
    Optional<Categoria> findIdByType(String c);

    long countByDeleted();
    Page<Categoria> findByDeleted(Pageable pageable);

    

}
