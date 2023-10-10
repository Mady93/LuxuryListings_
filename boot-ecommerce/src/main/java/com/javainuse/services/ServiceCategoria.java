package com.javainuse.services;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.transaction.Transactional;

import org.springframework.stereotype.Service;

@Service
public class ServiceCategoria {

    
    @PersistenceContext
    private EntityManager entityManager;


     @Transactional
    public void deleteCategory(Long categoriaId) {

            entityManager.createQuery("UPDATE Categoria c SET c.isActive = false WHERE c.id = :categoriaId")
                    .setParameter("categoriaId", categoriaId)
                    .executeUpdate();
        }
    

    @Transactional
    public void deleteAllCategories() {

        entityManager.createQuery("UPDATE Categoria c SET c.isActive = false")
                .executeUpdate();
    }

}
