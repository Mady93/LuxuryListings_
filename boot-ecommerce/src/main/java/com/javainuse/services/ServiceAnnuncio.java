package com.javainuse.services;

import java.nio.file.AccessDeniedException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Pageable;

import com.javainuse.entities.Annuncio;
import com.javainuse.entities.Categoria;
import com.javainuse.entities.Immobile;
import com.javainuse.entities.Indirizzo;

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


  public Annuncio creaRinnovataIl(Annuncio annuncio) {
        annuncio.setRinnovo(new Timestamp(System.currentTimeMillis()));
        return annuncio;
    }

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



   /*  @Transactional(readOnly = true)
    public List<Annuncio> getAnnunciByProvinciaRegioneCitta(String stringa, String categoria) throws ResourceNotFoundException, IllegalArgumentException {
        List<Annuncio> annunci = new ArrayList<>();
    
        List<Annuncio> allAnnunci = annuncioRepository.findAll();
    
        for (Annuncio annuncio : allAnnunci) {

            TipoAnnunci ann = annuncio.getType();

            Categoria categ = annuncio.getCategoria();
    
            // Controlla se l'annuncio ha la categoria specificata
            if (categ != null && categ.getType().equalsIgnoreCase(categoria) && ann == TipoAnnunci.VENDITA) {

            //if (categ != null && categ.getType().equalsIgnoreCase(categoria)) {
                Immobile immobile = annuncio.getImmobile();
    
                if (immobile != null) {
                    Indirizzo indirizzo = immobile.getIndirizzo();
    
                    if (indirizzo != null) {
                        String provincia = indirizzo.getProvincia();
                        String regione = indirizzo.getRegione();
                        String citta = indirizzo.getCitta();
    
                        if (provincia.equalsIgnoreCase(stringa) || regione.equalsIgnoreCase(stringa) || citta.equalsIgnoreCase(stringa)) {
                            annunci.add(annuncio);
                        }
                    }
                }
            }
        }
    
        return annunci;
    }
    
*/



@Transactional(readOnly = true)
public Page<Annuncio> getAnnunciByProvinciaRegioneCittaPaginated(String stringa, String cat, Pageable pageable) throws ResourceNotFoundException, IllegalArgumentException {
    

    List<Annuncio> annunci = new ArrayList<>();
    
    List<Annuncio> allAnnunci = annuncioRepository.findAll();

    long totalAnnunci = 0;

    for (Annuncio annuncio : allAnnunci) {
        Categoria categ = annuncio.getCategoria();

        if (categ != null && categ.getType().equalsIgnoreCase(cat)) { 
            Immobile immobile = annuncio.getImmobile();

            if (immobile != null) {
                Indirizzo indirizzo = immobile.getIndirizzo();

                if (indirizzo != null) {
                    String provincia = indirizzo.getProvincia();
                    String regione = indirizzo.getRegione();
                    String citta = indirizzo.getCitta();

                    if (provincia.equalsIgnoreCase(stringa) || regione.equalsIgnoreCase(stringa) || citta.equalsIgnoreCase(stringa)) {
                        annunci.add(annuncio);
                    }
                }
            }
        }
        
    }

    totalAnnunci = annunci.size();

    int start = (int) pageable.getOffset();
    int end = Math.min((start + pageable.getPageSize()), annunci.size());
    
    List<Annuncio> paginatedAnnunci = annunci.subList(start, end);
    
    return new PageImpl<>(paginatedAnnunci, pageable, totalAnnunci);
}






@Transactional(readOnly = true)
public Page<Annuncio> getAnnunciByProvinciaRegioneCittaTipoPaginated(String stringa, String cat, String tipo,
        Pageable pageable) throws ResourceNotFoundException, IllegalArgumentException {

    List<Annuncio> annunci = new ArrayList<>();

    List<Annuncio> allAnnunci = annuncioRepository.findAll();

    long totalAnnunci = 0;

    for (Annuncio annuncio : allAnnunci) {

        String ann = annuncio.getType();

        if (ann.equalsIgnoreCase(tipo)) {

            Categoria categ = annuncio.getCategoria();

            if (categ != null && categ.getType().equalsIgnoreCase(cat)) {
                Immobile immobile = annuncio.getImmobile();

                if (immobile != null) {
                    Indirizzo indirizzo = immobile.getIndirizzo();

                    if (indirizzo != null) {
                        String provincia = indirizzo.getProvincia();
                        String regione = indirizzo.getRegione();
                        String citta = indirizzo.getCitta();

                        if (provincia.equalsIgnoreCase(stringa) || regione.equalsIgnoreCase(stringa)
                                || citta.equalsIgnoreCase(stringa)) {
                            annunci.add(annuncio);
                        }
                    }
                }
            }
        }

    }

    totalAnnunci = annunci.size();

    int start = (int) pageable.getOffset();
    int end = Math.min((start + pageable.getPageSize()), annunci.size());

    List<Annuncio> paginatedAnnunci = annunci.subList(start, end);

    return new PageImpl<>(paginatedAnnunci, pageable, totalAnnunci);
}



@Transactional(readOnly = true)
public Page<Annuncio> getAnnunciByUserIdPaginated(Long userId, Pageable pageable) throws ResourceNotFoundException, IllegalArgumentException {
    List<Annuncio> allAnnunci = annuncioRepository.findByCreato_da(userId);

         long totalAnnunci = 0;

    if (allAnnunci.isEmpty()) {
       
        throw new ResourceNotFoundException(
                    "Unable to retrieve the page. No advertisements resource was found in the database for user with ID: "+userId);
    }

    totalAnnunci = allAnnunci.size();

    int start = (int) pageable.getOffset();
    int end = Math.min((start + pageable.getPageSize()), allAnnunci.size());

    List<Annuncio> paginatedAnnunci = allAnnunci.subList(start, end);

    return new PageImpl<>(paginatedAnnunci, pageable, totalAnnunci);
}








}
