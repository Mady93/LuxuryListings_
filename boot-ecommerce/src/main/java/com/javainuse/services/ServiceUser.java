package com.javainuse.services;

import java.nio.file.AccessDeniedException;
import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.transaction.Transactional;

import org.springframework.stereotype.Service;

@Service
public class ServiceUser {


    @PersistenceContext
    private EntityManager entityManager;


     @Transactional
    public void deleteUserAndRelatedData(Long userId) throws AccessDeniedException {

    // Elimina gli annunci associati all'utente
            entityManager.createQuery("UPDATE Annuncio a SET a.isActive = false WHERE a.creato_da.id = :userId")
                    .setParameter("userId", userId)
                    .executeUpdate();

            // Elimina l'utente stesso
            entityManager.createQuery("UPDATE User u SET u.isActive = false WHERE u.id = :userId")
                    .setParameter("userId", userId)
                    .executeUpdate();
        }
    

    @Transactional
    public void deleteAll() throws RuntimeException {
        
        // Elimina tutti i record dalla tabella Annuncio associati agli utenti non admin
        entityManager.createQuery("UPDATE Annuncio a SET a.isActive = false WHERE a.creato_da.id NOT IN :adminUserIds")
                .executeUpdate();

        // Elimina tutti gli utenti eccetto quelli con type "Admin"
        entityManager.createQuery("UPDATE User u SET u.isActive = false WHERE u.type <> 'Admin'")
                .executeUpdate();
    }

}
