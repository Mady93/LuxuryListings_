package com.javainuse.controllers;

import java.io.IOException;
import java.nio.file.AccessDeniedException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import javax.validation.Valid;

import org.jsoup.Connection;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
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
import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.javainuse.details.ApiResponse;
import com.javainuse.entities.Annuncio;
import com.javainuse.entities.Attivita;
import com.javainuse.entities.Categoria;
import com.javainuse.entities.Immobile;
import com.javainuse.entities.User;
import com.javainuse.exceptions.ImageUploadException;
import com.javainuse.exceptions.ResourceNotFoundException;
import com.javainuse.repositories.AnnuncioRepository;
import com.javainuse.repositories.CategoriaRepository;
import com.javainuse.repositories.ImmobileRepository;
import com.javainuse.repositories.UserRepository;
import com.javainuse.services.ServiceAnnuncio;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/advertisements", produces = "application/json")
public class AnnuncioController {

    /*
     * @Autowired
     * ServiceAnnuncio serviceAnnuncio;
     * 
     * @GetMapping("/all")
     * public ResponseEntity<List<Annuncio>> getAllAnnunci() {
     * List<Annuncio> annunci = serviceAnnuncio.getAllAnnunci();
     * 
     * if (annunci.isEmpty()) {
     * return new ResponseEntity<>(HttpStatus.NO_CONTENT);
     * } else {
     * return new ResponseEntity<>(annunci, HttpStatus.OK);
     * }
     * }
     */

    private byte[] imageBytes;

    private final AnnuncioRepository annuncioRepository;
    private final ServiceAnnuncio annuncioService;
    private final ImmobileRepository immobileRepository;
    private final UserRepository userRepository;
    private final CategoriaRepository categoriaRepository;

    @Autowired
    public AnnuncioController(AnnuncioRepository annuncioRepository, ServiceAnnuncio annuncioService,
            ImmobileRepository immobileRepository,
            UserRepository userRepository, CategoriaRepository categoriaRepository) {
        this.annuncioRepository = annuncioRepository;
        this.annuncioService = annuncioService;
        this.immobileRepository = immobileRepository;
        this.userRepository = userRepository;
        this.categoriaRepository = categoriaRepository;
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/count")
    public ResponseEntity<Integer> countAdvertisements() throws ResourceNotFoundException, IllegalArgumentException {
        Long count = annuncioRepository.countByNotDeleted();
        if (count == 0) {
            throw new ResourceNotFoundException(
                    "Unable to perform the count. No advertisements resource was found in the database");
        } else {
            return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/get")
    public ResponseEntity<List<Annuncio>> getAdvertisements(@RequestParam("page") int page,
            @RequestParam("size") int size)
            throws ResourceNotFoundException, IllegalArgumentException {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
        Page<Annuncio> pagedResult = annuncioRepository.findByNotDeleted(pageable);
        if (pagedResult.hasContent()) {
            return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
        } else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No advertisements resource was found in the database");
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/countDeleted")
    public ResponseEntity<Integer> countAdvertisementsDeleted()
            throws ResourceNotFoundException, IllegalArgumentException {
        Long count = annuncioRepository.countByDeleted();
        if (count == 0) {
            throw new ResourceNotFoundException(
                    "Unable to perform the count. No advertisements resource was found in the database");
        } else {
            return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/getDeleted")
    public ResponseEntity<List<Annuncio>> getAdvertisementsDeleted(@RequestParam("page") int page,
            @RequestParam("size") int size)
            throws ResourceNotFoundException, IllegalArgumentException {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
        Page<Annuncio> pagedResult = annuncioRepository.findByDeleted(pageable);
        if (pagedResult.hasContent()) {
            return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
        } else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No advertisements resource was found in the database");
        }
    }

    @PostMapping(path = "/upload", consumes = "multipart/form-data")
    public ResponseEntity<Object> uploadImage(@RequestParam("imageFile") MultipartFile file)
            throws ImageUploadException {

        try {

            this.imageBytes = file.getBytes();
            String message = "Image logo uploaded successfully";

            return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));

        } catch (IOException e) {
            throw new ImageUploadException(e.getMessage(), e.getCause());
        }
    }

    @Transactional
    @PostMapping(path = "/add/{idUser:\\d+}/{idCategoria:\\d+}/{idImmobile:\\d+}", consumes = { "application/json" })
    public ResponseEntity<Annuncio> postAdvertisementAdmin(@RequestBody @Valid Annuncio annuncio,
            @PathVariable("idUser") Long idUser,
            @PathVariable("idCategoria") Long idCategoria, @PathVariable("idImmobile") Long idImmobile)
            throws MethodArgumentNotValidException, IllegalArgumentException, DataIntegrityViolationException {

        Optional<User> optionalU = userRepository.findById(idUser);
        Optional<Categoria> optionalC = categoriaRepository.findById(idCategoria);
        Optional<Immobile> optionalI = immobileRepository.findById(idImmobile);

        if (optionalU.isPresent()) {

            if (optionalC.isPresent()) {

                if (optionalI.isPresent()) {

                    User user = optionalU.get();
                    Categoria categoria = optionalC.get();
                    Immobile immobile = optionalI.get();

                    annuncio.setCreato_da(user);
                    annuncio.setCategoria(categoria);
                    annuncio.setImmobile(immobile);
                    annuncio.setActive(true);
                    annuncio.setImg_logo(this.imageBytes);

                    Annuncio savedAnnuncio = annuncioRepository.save(annuncio);

                    this.imageBytes = null;

                    return ResponseEntity.status(HttpStatus.CREATED).body(savedAnnuncio);

                } else {

                    throw new ResourceNotFoundException(
                            "Unable to associate the resource. The property with ID: "
                                    + idImmobile + " was not found in the database");
                }

            } else {

                throw new ResourceNotFoundException(
                        "Unable to associate the resource. The category with ID: "
                                + idCategoria + " was not found in the database");
            }

        } else {

            throw new ResourceNotFoundException(
                    "Unable to associate the resource. The user resource with ID: "
                            + idUser + " was not found in the database");
        }

        //String message = "Advertisement created successfully";
        //return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse(HttpStatus.CREATED.value(), message));
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/{id:\\d+}/one")
    public ResponseEntity<Annuncio> getAdvertisementById(@PathVariable("id") Long id)
            throws ResourceNotFoundException, IllegalArgumentException {

        Optional<Annuncio> optional = annuncioRepository.findById(id);
        Annuncio annuncio = optional.orElseThrow(
                () -> new ResourceNotFoundException(
                        "Unable to retrieve the resource. The advertisement resource with ID: "
                                + id + " was not found in the database"));
        return ResponseEntity.ok().body(annuncio);
    }

    @Transactional
    @PutMapping(path = "/update/{id:\\d+}", consumes = "application/json")
    public ResponseEntity<Object> putAdvertisement(
            @PathVariable("id") Long id,
            @RequestBody @Valid Annuncio annuncio)
            throws ResourceNotFoundException, MethodArgumentNotValidException, IllegalArgumentException {

        Optional<Annuncio> optional = annuncioRepository.findByIdByNotDeleted(id);

        if (optional.isPresent()) {

            Annuncio existing = optional.get();

            copyAdvertisement(existing, annuncio);

            Annuncio savedAnnuncio = annuncioRepository.save(existing);

            //String message = "Advertisement updated successfully";
            //return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
			
			return ResponseEntity.status(HttpStatus.OK).body(savedAnnuncio);
        } else {
            throw new ResourceNotFoundException("Unable to perform the modification. The Advertisement with ID: " + id
                    + " was not found in the database");
        }
    }

    private void copyAdvertisement(Annuncio existing, Annuncio annuncio) {
        existing.setTitolo(annuncio.getTitolo());
        existing.setDescrizione(annuncio.getDescrizione());
        existing.setStato(annuncio.getStato());
        existing.setType(annuncio.getType());
        existing.setRinnovo(annuncio.getRinnovo());
        existing.setAgenzia(annuncio.getAgenzia());
        existing.setNome_agenzia(annuncio.getNome_agenzia());
        existing.setPercentuale_agenzia(annuncio.getPercentuale_agenzia());
        existing.setUrl_agenzia(annuncio.getUrl_agenzia());
        /*existing.setNome_contatto(annuncio.getNome_contatto());
        existing.setNumero_telefono(annuncio.getNumero_telefono());
        existing.setEmail_contatto(annuncio.getEmail_contatto()); */
        existing.setImg_logo(this.imageBytes);
        existing.setDeposito(annuncio.getDeposito());

    }

    @Transactional
    @DeleteMapping(path = "/{annuncioId:\\d+}/delete")
    public ResponseEntity<Object> deleteAdvertisement(@PathVariable("annuncioId") Long annuncioId)
            throws ResourceNotFoundException, IllegalArgumentException, AccessDeniedException {

        annuncioService.deleteAdvertisement(annuncioId);

        String message = "Advertisement has been deleted successfully";
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));

    }

    @Transactional
    @DeleteMapping("/deleteAll")
    public ResponseEntity<ApiResponse> deleteAllAdvertisements() throws IllegalArgumentException, RuntimeException {
        List<Annuncio> list = annuncioRepository.findByNotDeletedList();
        if (!list.isEmpty()) {
            annuncioService.deleteAllAdvertisements();
            String message = "Advertisements have been deleted successfully";
            return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
        } else {
            throw new ResourceNotFoundException(
                    "Unable to perform the deletion. No advertisements was not found in the database");
        }
    }


    @Transactional(readOnly = true)
    @GetMapping("/getAnnunciByIndirizzo")
    public ResponseEntity<List<Annuncio>> getAnnunciByIndirizzo(
            @RequestParam("stringa") String stringa,
            @RequestParam("categoria") String categoria,
            @RequestParam("page") int page,
            @RequestParam("size") int size) {

        String cat = categoria.replace('_', ' ');
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());

        Page<Annuncio> pagedResult = annuncioService.getAnnunciByProvinciaRegioneCittaPaginated(stringa, cat,
                pageable);

        if (pagedResult.hasContent()) {
            return ResponseEntity.ok().body(pagedResult.getContent());
        } else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No advertisements resource was found in the database");
        }
    }



     @Transactional(readOnly = true)
    @GetMapping("/getAnnunciBytipo")
    public ResponseEntity<Map<String, Object>> getAnnunciByTipo(
            @RequestParam("stringa") String stringa,
            @RequestParam("categoria") String categoria,
            @RequestParam("tipo") String tipo,
            @RequestParam("page") int page,
            @RequestParam("size") int size) {

        //String cat = categoria.replace('_', ' ');
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());


        Page<Annuncio> pagedResult;

        if (tipo == "") {
            pagedResult = annuncioService.getAnnunciByProvinciaRegioneCittaPaginated(stringa, categoria,
                pageable);

        } else {
            pagedResult = annuncioService.getAnnunciByProvinciaRegioneCittaTipoPaginated(stringa, categoria, tipo,
                pageable);
        }

        

       /* if (pagedResult.hasContent()) {
            return ResponseEntity.ok().body(pagedResult.getContent());
        }*/
        if (pagedResult.hasContent()) {

        Map<String, Object> response = new HashMap<>();
        response.put("annunci", pagedResult.getContent());
        response.put("totalAnnunci", pagedResult.getTotalElements());
        return ResponseEntity.ok().body(response); 

    }else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No advertisements resource was found in the database");
        }
    }


    @GetMapping("/getAgencies")
    public ResponseEntity<String> stealAgencies(@RequestParam("zoneId") String zoneId) throws IOException {

        

        Connection connection = Jsoup
                .connect("https://www.immobiliare.it/agenzie-immobiliari/roma/?idMZona[]=" + zoneId);
        connection.userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/118.0");
        connection.referrer("https://www.immobiliare.it/agenzie-immobiliari/");
        connection.header("Host", "www.immobiliare.it");
        Document doc = connection.get();

        Elements agElements = doc.select(".in-agListItem");

        ObjectMapper om = new ObjectMapper();
        ArrayNode agenzieArray = om.createArrayNode();

        agElements.forEach(el -> {
            String img = el.select(".nd-figure__content").attr("src");
            Element t = el.select(".in-agencyTitle").first();
            String title = t.text();
            String link = t.attr("href");
            String address = el.select(".in-agencyAddress").text();
            String desc = el.select(".in-agencyDescription").text();
            String tel = "";

            ObjectNode agenziaNode = JsonNodeFactory.instance.objectNode();
            agenziaNode.put("img", img);
            agenziaNode.put("title", title);
            agenziaNode.put("link", link);
            agenziaNode.put("address", address);
            agenziaNode.put("desc", desc);
            agenziaNode.put("tel", tel);

            agenzieArray.add(agenziaNode);
        });

        String json = om.writeValueAsString(agenzieArray);
        return new ResponseEntity<String>(json, null, 200);
    }



     @Transactional(readOnly = true)
    @GetMapping("/getAnnunciByUserId")
    public ResponseEntity<Map<String, Object>> getAnnunciByUser(
            @RequestParam("userId") Long userId,
            @RequestParam("page") int page,
            @RequestParam("size") int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());

        Page<Annuncio> pagedResult = annuncioService.getAnnunciByUserIdPaginated(userId,pageable);

        /*if (pagedResult.hasContent()) {
            return ResponseEntity.ok().body(pagedResult.getContent());
        }*/
         if (pagedResult.hasContent()) {

        Map<String, Object> response = new HashMap<>();
        response.put("annunci", pagedResult.getContent());
        response.put("totalAnnunci", pagedResult.getTotalElements());
        return ResponseEntity.ok().body(response);  
         }else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No advertisements resource was found in the database for user with ID: "+userId);
        }
    }


}