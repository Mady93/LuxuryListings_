package com.javainuse.controllers;

import java.nio.file.AccessDeniedException;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;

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
import com.javainuse.entities.Annuncio;
import com.javainuse.entities.Attivita;
import com.javainuse.entities.User;
import com.javainuse.exceptions.ResourceNotFoundException;
import com.javainuse.repositories.AnnuncioRepository;
import com.javainuse.repositories.AttivitaRepository;
import com.javainuse.repositories.UserRepository;
import com.javainuse.services.ServiceAttivita;
import com.javainuse.services.ServiceEmail;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/activities", produces = "application/json")
public class AttivitaController {

	private final AttivitaRepository attivitaRepository;
	private final ServiceAttivita attivitaService;
	private final AnnuncioRepository annuncioRepository;
	private final UserRepository userRepository;
	private final ServiceEmail emailService;

	@Autowired
	public AttivitaController(AttivitaRepository attivitaRepository, ServiceAttivita attivitaService,
			AnnuncioRepository annuncioRepository, UserRepository userRepository,ServiceEmail emailService) {
		this.attivitaRepository = attivitaRepository;
		this.attivitaService = attivitaService;
		this.annuncioRepository = annuncioRepository;
		this.userRepository = userRepository;
		this.emailService = emailService;
	}

	@Transactional(readOnly = true)
	@GetMapping("/getActivitiesActiveByPageAndSize")
	public ResponseEntity<List<Attivita>> getActivitiesActiveByPageAndSize(@RequestParam("page") int page,
			@RequestParam("size") int size) {

		Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
		Page<Attivita> pagedResult = attivitaService.getActivitiesActiveByPage(pageable);

		if (pagedResult.hasContent()) {
			return ResponseEntity.ok().body(pagedResult.getContent());
		} else {
			throw new ResourceNotFoundException(
					"Unable to retrieve the page: " + page
							+ ". No activities actived resource was found in the database");
		}
	}

	@Transactional(readOnly = true)
	@GetMapping("/getActivitiesDeletedByPageAndSize")
	public ResponseEntity<List<Attivita>> getActivitiesDeletedByPageAndSize(@RequestParam("page") int page,
			@RequestParam("size") int size) {

		Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
		Page<Attivita> pagedResult = attivitaService.getActivitiesDeletedByPage(pageable);

		if (pagedResult.hasContent()) {
			return ResponseEntity.ok().body(pagedResult.getContent());
		} else {
			throw new ResourceNotFoundException(
					"Unable to retrieve the page: " + page
							+ ". No activities deleted resource was found in the database");
		}
	}

	@Transactional
	@PostMapping(path = "/add/{idUser:\\d+}/{idAnnuncio:\\d+}", consumes = { "application/json" })
	public ResponseEntity<Attivita> postAttivita(@RequestBody @Valid Attivita attivita,
			@PathVariable("idUser") Long idUser,
			@PathVariable("idAnnuncio") Long idAnnuncio)
			throws MethodArgumentNotValidException, IllegalArgumentException, DataIntegrityViolationException {

		Optional<User> optionalU = userRepository.findById(idUser);
		Optional<Annuncio> optionalA = annuncioRepository.findById(idAnnuncio);

		if (optionalU.isPresent()) {
			if (optionalA.isPresent()) {

				User user = optionalU.get();
				Annuncio annuncio = optionalA.get();

				attivita.setInserzionista(user);
				attivita.setInserzione(annuncio);
				attivita.setActive(true);
				//attivita.setStato("Aperta");

				if ("Appuntamento".equals(attivita.getRichiesta())) {
					attivita.setStato("Aperta");
		
				} else if ("Informazioni".equals(attivita.getRichiesta())) {
					attivita.setStato("Chiusa");
					attivitaService.creaChiusaIl(attivita);
				
				}


				/*CompletableFuture<Void> future = CompletableFuture.runAsync(() -> {
					String obj_ = attivita.getDescrizioneBreve();
					String msg_ = attivita.getDescrizioneLunga();
					emailService.sendEmail(attivita.getInserzionista().getEmail(), obj_, msg_);
				});*/

				CompletableFuture<Void> future = CompletableFuture.runAsync(() -> {
					String from = attivita.getEmail_mittente(); 
					String to = attivita.getInserzionista().getEmail();
					String obj_ = attivita.getDescrizione_breve();
					String msg_ = attivita.getDescrizione_lunga();
					emailService.sendEmail(from, to, obj_, msg_);
				});
				

				Attivita savedAttivita = attivitaRepository.save(attivita);
				System.out.println("aperta_il: " + savedAttivita.getAperta_il());
		
				return ResponseEntity.status(HttpStatus.CREATED).body(savedAttivita);

			} else {

				throw new ResourceNotFoundException(
						"Unable to associate the resource. The advertisement with ID: "
								+ idAnnuncio + " was not found in the database");
			}

		} else {

			throw new ResourceNotFoundException(
					"Unable to associate the resource. The user resource with ID: "
							+ idUser + " was not found in the database");
		}
	}

	@Transactional(readOnly = true)
	@GetMapping(path = "/{id:\\d+}/one")
	public ResponseEntity<Attivita> getACtivityById(@PathVariable("id") Long id)
			throws ResourceNotFoundException, IllegalArgumentException {

		Optional<Attivita> optional = attivitaRepository.findById(id);
		Attivita attivita = optional.orElseThrow(
				() -> new ResourceNotFoundException(
						"Unable to retrieve the resource. The activity resource with ID: "
								+ id + " was not found in the database"));

		return ResponseEntity.ok().body(attivita);
	}

	@Transactional
@PutMapping(path = "/update/{id:\\d+}", consumes = "application/json")
public ResponseEntity<Object> putActivity(
        @PathVariable("id") Long id,
        @RequestBody @Valid Attivita attivita)
        throws ResourceNotFoundException, MethodArgumentNotValidException, IllegalArgumentException {

    Optional<Attivita> optional = attivitaRepository.findByIdByNotDeleted(id);

    if (optional.isPresent()) {
        Attivita existing = optional.get();

        // Verifica se lo stato è stato modificato
        if (!existing.getStato().equals(attivita.getStato())) {
            // Lo stato è stato modificato, quindi esegui l'aggiornamento
            existing.setStato(attivita.getStato());

			if ("Chiusa".equals(existing.getStato()) && "Appuntamento".equals(existing.getRichiesta())) {
				System.out.println("Lo stato è: "+existing.getStato());
                attivitaService.pianificaChiusaIlDopoUnOra(existing.getId());
                } 
				
				else if (existing.getStato().equals("Cancellata")) {
				
                attivitaService.creaCancellataIl(existing);
				existing.setMotivo_mancellazione(attivita.getMotivo_mancellazione());

            } else if (existing.getStato().equals("Rifiutata")) {

                attivitaService.creaRiffiutataIl(existing);
				existing.setMotivo_riffiuto(attivita.getMotivo_riffiuto());

            }
        }

        Attivita savedAttivita = attivitaRepository.save(existing);

        return ResponseEntity.status(HttpStatus.OK).body(savedAttivita);
    } else {
        throw new ResourceNotFoundException("Unable to perform the modification. The Activity with ID: " + id
                + " was not found in the database");
    }
}

	@Transactional
@DeleteMapping(path = "/{attivitaId:\\d+}/delete")
public ResponseEntity<Object> deleteActivity(@PathVariable("attivitaId") Long attivitaId)
        throws ResourceNotFoundException, IllegalArgumentException, AccessDeniedException {

    Optional<Attivita> optional = attivitaRepository.findByIdByNotDeleted(attivitaId);
    if (optional.isPresent()) {
        attivitaService.deleteActivity(attivitaId);

        String message = "Activity has been deleted successfully";
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
    } else {
        throw new ResourceNotFoundException("Unable to perform the deletion. The activity resource with ID: " + attivitaId
                + " was not found in the database");
    }
}


@Transactional
@DeleteMapping(path = "/deleteAll")
public ResponseEntity<ApiResponse> deleteAllActivities() throws IllegalArgumentException, RuntimeException {
 
    List<Attivita> list = attivitaRepository.findByNotDeleted();
    if (!list.isEmpty()) {
        attivitaService.deleteAllActivities();
        String message = "Activities have been deleted successfully";
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
    } else {
        throw new ResourceNotFoundException("Unable to perform the deletion. No activities was not found in the database");
    }
}


@Transactional(readOnly = true)
	@GetMapping(path = "/getList/{userId:\\d+}")
	public ResponseEntity<List<Attivita>> getAppointmentsList(@PathVariable("userId") Long userId) throws ResourceNotFoundException {
		List<Attivita> appointments = attivitaRepository.findByNotDeletedAndByUserIdList(userId);
		if (!appointments.isEmpty()) {
			return new ResponseEntity<>(appointments, HttpStatus.OK);
		} else {
			throw new ResourceNotFoundException("No categories resource was found in the database");
		}
	}


}
