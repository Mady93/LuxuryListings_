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

        // Conta il numero di utenti con tipo "Admin"
        long adminUserCount = entityManager
                .createQuery("SELECT COUNT(u) FROM User u WHERE u.type = 'Admin' AND u.isActive = true", Long.class)
                .getSingleResult();

        // Verifica se l'utente da eliminare è un admin
        boolean isUserAdmin = entityManager
                .createQuery(
                        "SELECT CASE WHEN u.type = 'Admin' AND u.isActive = true THEN TRUE ELSE FALSE END FROM User u WHERE u.id = :userId",
                        Boolean.class)
                .setParameter("userId", userId)
                .getSingleResult();

        if (isUserAdmin && adminUserCount <= 1) {
            throw new AccessDeniedException("");
        } else {

            // Elimina gli annunci associati all'utente
            entityManager.createQuery("UPDATE Annuncio a SET a.isActive = false WHERE a.creato_da.id = :userId")
                    .setParameter("userId", userId)
                    .executeUpdate();

            // Elimina l'utente stesso
            entityManager.createQuery("UPDATE User u SET u.isActive = false WHERE u.id = :userId")
                    .setParameter("userId", userId)
                    .executeUpdate();
        }
    }

    @Transactional
    public void deleteAllExceptAdmin() throws RuntimeException {
        // Ottieni il numero di utenti con type diverso da "Admin"
        long nonAdminUserCount = entityManager
                .createQuery("SELECT COUNT(u) FROM User u WHERE u.type <> 'Admin' AND u.isActive = true", Long.class)
                .getSingleResult();

        if (nonAdminUserCount <= 0) {
            throw new RuntimeException();

        }

        // Ottieni gli ID degli utenti con type "Admin"
        List<Long> adminUserIds = entityManager
                .createQuery("SELECT u.id FROM User u WHERE u.type = 'Admin' AND u.isActive = true", Long.class)
                .getResultList();

        // Elimina tutti i record dalla tabella Annuncio associati agli utenti non admin
        entityManager.createQuery("UPDATE Annuncio a SET a.isActive = false WHERE a.creato_da.id NOT IN :adminUserIds")
                .setParameter("adminUserIds", adminUserIds)
                .executeUpdate();

        // Elimina tutti gli utenti eccetto quelli con type "Admin"
        entityManager.createQuery("UPDATE User u SET u.isActive = false WHERE u.type <> 'Admin'")
                .executeUpdate();
    }

}
