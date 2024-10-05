package com.javainuse.controllers;

import java.nio.file.AccessDeniedException;
import java.util.List;
import java.util.Optional;
import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.javainuse.details.ApiResponse;
import com.javainuse.entities.Immobile;
import com.javainuse.entities.Indirizzo;
import com.javainuse.exceptions.ResourceNotFoundException;
import com.javainuse.repositories.AnnuncioRepository;
import com.javainuse.repositories.ImmagineRepository;
import com.javainuse.repositories.ImmobileRepository;
import com.javainuse.repositories.IndirizzoRepository;
import com.javainuse.services.ServiceImmobile;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/properties", produces = "application/json")
public class ImmobileController {

    /*
      @Autowired
      ServiceImmobile serviceImmobile;
      
      
      @GetMapping("/all")
      public ResponseEntity<List<Immobile>> getAllAnnunci() {
      List<Immobile> annunci = serviceImmobile.getAllImmobili();
      
      if (annunci.isEmpty()) {
      return new ResponseEntity<>(HttpStatus.NO_CONTENT);
      } else {
      return new ResponseEntity<>(annunci, HttpStatus.OK);
      }
      }
      
     */

    private final ImmobileRepository immobileRepository;
    private final ServiceImmobile immobileService;
    private final AnnuncioRepository annuncioRepository;
    private final ImmagineRepository immagineRepository;
    private final IndirizzoRepository indirizzoRepository;

    @Autowired
    public ImmobileController(ImmobileRepository immobileRepository, ServiceImmobile immobileService,
            AnnuncioRepository annuncioRepository, ImmagineRepository immagineRepository, IndirizzoRepository indirizzoRepository) {
        this.immobileRepository = immobileRepository;
        this.immobileService = immobileService;
        this.annuncioRepository = annuncioRepository;
        this.immagineRepository = immagineRepository;
        this.indirizzoRepository = indirizzoRepository;
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/count")
    public ResponseEntity<Integer> countProperties() throws ResourceNotFoundException, IllegalArgumentException {
        Long count = immobileRepository.countByNotDeleted();
        if (count == 0) {
            throw new ResourceNotFoundException(
                    "Unable to perform the count. No propertis resource was found in the database");
        } else {
            return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/get")
    public ResponseEntity<List<Immobile>> getProperties(@RequestParam("page") int page, @RequestParam("size") int size)
            throws ResourceNotFoundException, IllegalArgumentException {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
        Page<Immobile> pagedResult = immobileRepository.findByNotDeleted(pageable);
        if (pagedResult.hasContent()) {
            return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
        } else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No properties resource was found in the database");
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/countDeleted")
    public ResponseEntity<Integer> countPropertiesDeleted() throws ResourceNotFoundException, IllegalArgumentException {
        Long count = immobileRepository.countByDeleted();
        if (count == 0) {
            throw new ResourceNotFoundException(
                    "Unable to perform the count. No properties resource was found in the database");
        } else {
            return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/getDeleted")
    public ResponseEntity<List<Immobile>> getPropertiesDeleted(@RequestParam("page") int page,
            @RequestParam("size") int size)
            throws ResourceNotFoundException, IllegalArgumentException {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
        Page<Immobile> pagedResult = immobileRepository.findByDeleted(pageable);
        if (pagedResult.hasContent()) {
            return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
        } else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No properties resource was found in the database");
        }
    }


    @Transactional
    @PostMapping(path = "/add/{idIndirizzo:\\d+}", consumes = {"application/json"})
    public ResponseEntity<Object> postProperty(@RequestBody @Valid Immobile immobile, @PathVariable("idIndirizzo") Long idIndirizzo)
            throws MethodArgumentNotValidException, IllegalArgumentException, DataIntegrityViolationException {

        Optional<Indirizzo> optional = indirizzoRepository.findById(idIndirizzo);
        Indirizzo indirizzo = optional.orElseThrow(
                () -> new ResourceNotFoundException("Unable to retrieve the resource. The address resource with ID: "
                        + idIndirizzo + " was not found in the database"));

        immobile.setActive(true);
        immobile.setIndirizzo(indirizzo);
       Immobile savedImmobile = immobileRepository.save(immobile);

        //String message = "Property created successfully";
        //return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse(HttpStatus.CREATED.value(), message));
        return ResponseEntity.status(HttpStatus.CREATED).body(savedImmobile);

    }


    @Transactional(readOnly = true)
    @GetMapping(path = "/{id:\\d+}/one")
    public ResponseEntity<Immobile> getPropertyById(@PathVariable("id") Long id)
            throws ResourceNotFoundException, IllegalArgumentException {

        Optional<Immobile> optional = immobileRepository.findById(id);
        Immobile immobile = optional.orElseThrow(
                () -> new ResourceNotFoundException("Unable to retrieve the resource. The property resource with ID: "
                        + id + " was not found in the database"));
        return ResponseEntity.ok().body(immobile);
    }


@Transactional
@PutMapping(path = "/update/{id:\\d+}", consumes = "application/json")
public ResponseEntity<Object> putProperty(@PathVariable("id") Long id, @RequestBody @Valid Immobile immobile)
        throws ResourceNotFoundException, MethodArgumentNotValidException, IllegalArgumentException {

    Optional<Immobile> optional = immobileRepository.findByIdByNotDeleted(id);

    if (optional.isPresent()) {

        Immobile existing = optional.get();

        copyProperties(existing, immobile);

                immobileRepository.save(existing);

                String message = "Property updated successfully";

                return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
            } else {
                throw new ResourceNotFoundException("Unable to perform the modification. The property with ID: " + id + " was not found in the database");
            }
    }




private void copyProperties(Immobile existing, Immobile immobile) {
            existing.setSuperficie(immobile.getSuperficie());
            existing.setType_superficie(immobile.getType_superficie());
            existing.setPrezzo(immobile.getPrezzo());
            existing.setDisponibilita(immobile.getDisponibilita());
            existing.setClasse_energetica(immobile.getClasse_energetica());
            existing.setResidenziale(immobile.getResidenziale());
            existing.setNum_piano(immobile.getNum_piano());
            existing.setAscensore(immobile.getAscensore());
            existing.setTot_piani(immobile.getTot_piani());
            existing.setAnno_costruzione(immobile.getAnno_costruzione());
            existing.setNum_vani(immobile.getNum_vani());
            existing.setArredato(immobile.getArredato());
            existing.setSpese_condominio(immobile.getSpese_condominio());
            existing.setCucina_abitabile(immobile.getCucina_abitabile());
            existing.setCucinotto(immobile.getCucinotto());
            existing.setCucina_vista(immobile.getCucina_vista());
            existing.setNum_camere(immobile.getNum_camere());
            existing.setNum_bagni(immobile.getNum_bagni());
            existing.setNum_terrazzi(immobile.getNum_terrazzi());
            existing.setRiscaldamento(immobile.getRiscaldamento());
            existing.setClimatizzazione(immobile.getClimatizzazione());
            existing.setStudiolo(immobile.getStudiolo());
            existing.setRipostiglio(immobile.getRipostiglio());
            existing.setCantina(immobile.getCantina());
            existing.setGarage(immobile.getGarage());
            existing.setPosto_auto(immobile.getPosto_auto());
            existing.setUnita_abitatitive(immobile.getUnita_abitatitive());
            existing.setBagno_disabili(immobile.getBagno_disabili());
            existing.setAltezza_soffitti(immobile.getAltezza_soffitti());
            existing.setNum_vetrine_strada(immobile.getNum_vetrine_strada());
            existing.setUltima_attivita(immobile.getUltima_attivita());
            existing.setDati_catastali(immobile.getDati_catastali());
            existing.setCapienza_auto(immobile.getCapienza_auto());
            existing.setCapienza_moto(immobile.getCapienza_moto());
            existing.setLarghezza_porta(immobile.getLarghezza_porta());
            existing.setDisposizione_interni(immobile.getDisposizione_interni());
            existing.setNum_campate(immobile.getNum_campate());
            existing.setTipo_campate(immobile.getTipo_campate());
            existing.setAltezza_capannone(immobile.getAltezza_capannone());
            existing.setAltezza_sottotrave(immobile.getAltezza_sottotrave());
            existing.setDislivello(immobile.getDislivello());
            existing.setAccesso_strada(immobile.getAccesso_strada());
            existing.setAltezza_edificabile(immobile.getAltezza_edificabile());
            existing.setArea_edificabile(immobile.getArea_edificabile());
            existing.setQualifica_urbanistica(immobile.getQualifica_urbanistica());
            existing.setActive(true);
            //existing.setIndirizzo(immobile.getIndirizzo());
            //existing.setAnnuncio(immobile.getAnnuncio());
            //existing.setImmagini(immobile.getImmagini());
            
}


    @Transactional
    @DeleteMapping(path = "/{immobileId:\\d+}/delete")
    public ResponseEntity<Object> deleteProperty(@PathVariable("immobileId") Long immobileId)
            throws ResourceNotFoundException, IllegalArgumentException, AccessDeniedException {

        Optional<Immobile> optional = immobileRepository.findByIdByNotDeleted(immobileId);
        if (optional.isPresent()) {

            immobileService.deleteProperty(immobileId);

            String message = "Property has been deleted successfully";
            return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
        } else {
            throw new ResourceNotFoundException(
                    "Unable to perform the deletion. The property resource with ID: " + immobileId
                            + " was not found in the database");
        }
    }

    @Transactional
    @DeleteMapping(path = "/deleteAll")
    public ResponseEntity<ApiResponse> deleteProperties() throws IllegalArgumentException, RuntimeException {

        List<Immobile> list = immobileRepository.findByNotDeletedList();
        if (!list.isEmpty()) {
            immobileService.deleteAllProperties();
            String message = "Properties have been deleted successfully";
            return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
        } else {
            throw new ResourceNotFoundException(
                    "Unable to perform the deletion. No properties was not found in the database");
        }
    }

}
