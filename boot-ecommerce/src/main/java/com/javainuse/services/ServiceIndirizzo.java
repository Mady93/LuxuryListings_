package com.javainuse.services;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.transaction.Transactional;

import org.springframework.stereotype.Service;

@Service
public class ServiceIndirizzo {

     @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void deleteAddress(Long indirizzoId) {

            entityManager.createQuery("UPDATE Indirizzo i SET i.isActive = false WHERE i.id = :indirizzoId")
                    .setParameter("indirizzoId", indirizzoId)
                    .executeUpdate();
        }
    

    @Transactional
    public void deleteAllAddresses() {

        entityManager.createQuery("UPDATE Indirizzo i SET i.isActive = false")
                .executeUpdate();
    }


}
