package com.javainuse.services;

import java.nio.file.AccessDeniedException;
import java.util.List;
import java.util.Optional;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.javainuse.entities.Annuncio;
import com.javainuse.entities.Immobile;
import com.javainuse.exceptions.ResourceNotFoundException;
import com.javainuse.repositories.AnnuncioRepository;
import com.javainuse.repositories.ImmobileRepository;

@Service
public class ServiceAnnuncio {

   private final AnnuncioRepository annuncioRepository;
    private final ServiceImmobile immobileService;
    private final ImmobileRepository immobileRepository;
    
 

    @Autowired
    public ServiceAnnuncio(AnnuncioRepository annuncioRepository, ServiceImmobile immobileService, ImmobileRepository immobileRepository) {
        this.annuncioRepository = annuncioRepository;
        this.immobileService = immobileService;
        this.immobileRepository = immobileRepository;
}

	@PersistenceContext
	private EntityManager entityManager;

/*
 
	@Autowired
    private AnnuncioRepository annuncioRepository;  

    public List<Annuncio> getAllAnnunci() {
        return annuncioRepository.findAll();
    }

 */

 @Transactional
    public void deleteAdvertisement(Long annuncioId) throws ResourceNotFoundException, IllegalArgumentException, AccessDeniedException {
        Optional<Annuncio> optionalAnnuncio = annuncioRepository.findByIdByNotDeleted(annuncioId);

        if (optionalAnnuncio.isPresent()) {

            Annuncio annuncio = optionalAnnuncio.get();

            Immobile immobile = annuncio.getImmobile();

            if (immobile != null) {

                immobile.setActive(false);

                // Se ci sono immagini correlate a Immobile, si impostano come non attive
                immobile.getImmagini().forEach(immagine -> immagine.setActive(false));

                immobileRepository.save(immobile);
            } 

            annuncio.setActive(false);
            annuncioRepository.save(annuncio);

        } else {

            throw new ResourceNotFoundException("Unable to perform the deletion. The property resource with ID: " + annuncioId
            + " was not found in the database");
        }
    }

@Transactional
    public void deleteAllAdvertisements() throws IllegalArgumentException, RuntimeException {
        List<Annuncio> annunci = annuncioRepository.findAll();

        for (Annuncio annuncio : annunci) {
            Immobile immobile = annuncio.getImmobile();

            if (immobile != null) {
                immobileService.deletePropertyList(immobile.getId());
            }

            annuncio.setActive(false);
        }

        annuncioRepository.saveAll(annunci);
    }
}
