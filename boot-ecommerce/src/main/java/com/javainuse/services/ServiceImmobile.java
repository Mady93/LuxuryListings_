package com.javainuse.services;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import org.springframework.stereotype.Service;

@Service
public class ServiceImmobile {

    @PersistenceContext
	private EntityManager entityManager;

    /*
     @Autowired
    private ImmobileRepository immobileRepository;

    public List<Immobile> getAllImmobili() {
        return immobileRepository.findAll();
    }
     */

     public void deleteProperty(Long immobileId) {
        entityManager.createQuery("UPDATE Immagine i SET i.isActive = false WHERE i.immobile.id = :immobileId")
                .setParameter("immobileId", immobileId)
                .executeUpdate();

    
    entityManager.createQuery("UPDATE Immobile u SET u.isActive = false WHERE u.id = :immobileId")
                .setParameter("immobileId", immobileId)
                .executeUpdate();


    entityManager.createQuery("UPDATE Annuncio a SET a.isActive = false WHERE a.immobile.id = :immobileId")
                .setParameter("immobileId", immobileId)
                .executeUpdate();

    
        
    }
    
    public void deleteAllProperties() {
        entityManager.createQuery("UPDATE Immagine i SET i.isActive = false")
                .executeUpdate();
        
         entityManager.createQuery("UPDATE Annuncio a SET a.isActive = false")
                .executeUpdate();
    
        entityManager.createQuery("UPDATE Immobile u SET u.isActive = false")
                .executeUpdate();
    }
    

     public void deletePropertyList(Long immobileId) {
        entityManager.createQuery("UPDATE Immagine i SET i.isActive = false WHERE i.immobile.id = :immobileId")
                .setParameter("immobileId", immobileId)
                .executeUpdate();

    
    entityManager.createQuery("UPDATE Immobile u SET u.isActive = false WHERE u.id = :immobileId")
                .setParameter("immobileId", immobileId)
                .executeUpdate();

    }

}
