package com.javainuse.services;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.transaction.Transactional;
import org.springframework.stereotype.Service;

@Service
public class ServiceImmagine {

    @PersistenceContext
	private EntityManager entityManager;

   /*
     @Autowired
    private ImmagineRepository immagineRepository;

    public List<Immagine> getAllImages() {
        return immagineRepository.findAll();
    }

    */
    @Transactional
    public void deleteImage(Long immagineId) {

        entityManager.createQuery("UPDATE Immagine c SET c.isActive = false WHERE c.id = :immagineId")
                    .setParameter("immagineId", immagineId)
                    .executeUpdate();
    }

    @Transactional
    public void deleteAllImages() {
        entityManager.createQuery("UPDATE Immagine c SET c.isActive = false")
        .executeUpdate();
    }

}
