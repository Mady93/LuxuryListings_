package com.javainuse.controllers;

import java.io.IOException;
import java.nio.file.AccessDeniedException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.javainuse.details.ApiResponse;
import com.javainuse.entities.Immagine;
import com.javainuse.entities.Immobile;
import com.javainuse.exceptions.ResourceNotFoundException;
import com.javainuse.repositories.ImmagineRepository;
import com.javainuse.repositories.ImmobileRepository;
import com.javainuse.services.ServiceImmagine;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/images", produces = "application/json")
public class ImmagineController {


    /*
      @Autowired
      ServiceImmagine serviceImmagine;
      
      
      
      @GetMapping("/all")
      public ResponseEntity<List<Immagine>> getAllAnnunci() {
      List<Immagine> annunci = serviceImmagine.getAllImages();
      
      if (annunci.isEmpty()) {
      return new ResponseEntity<>(HttpStatus.NO_CONTENT);
      } else {
      return new ResponseEntity<>(annunci, HttpStatus.OK);
      }
      }
     */

     // gestione separata dell'array di byte

    private final ServiceImmagine immagineService;
    private final ImmagineRepository immagineRepository;
    private final ImmobileRepository immobileRepository;

    @Autowired
    public ImmagineController(ServiceImmagine immagineService, ImmagineRepository immagineRepository,
            ImmobileRepository immobileRepository) {
        this.immagineService = immagineService;
        this.immagineRepository = immagineRepository;
        this.immobileRepository = immobileRepository;
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/count")
    public ResponseEntity<Integer> countImages() throws ResourceNotFoundException, IllegalArgumentException {
        Long count = immagineRepository.countByNotDeleted();
        if (count == 0) {
            throw new ResourceNotFoundException(
                    "Unable to perform the count. No images resource was found in the database");
        } else {
            return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/get")
    public ResponseEntity<List<Immagine>> getImagses(@RequestParam("page") int page, @RequestParam("size") int size)
            throws ResourceNotFoundException, IllegalArgumentException {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
        Page<Immagine> pagedResult = immagineRepository.findByNotDeleted(pageable);
        if (pagedResult.hasContent()) {
            return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
        } else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No images resource was found in the database");
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/countDeleted")
    public ResponseEntity<Integer> countImagesDeleted() throws ResourceNotFoundException, IllegalArgumentException {
        Long count = immagineRepository.countByDeleted();
        if (count == 0) {
            throw new ResourceNotFoundException(
                    "Unable to perform the count. No images resource was found in the database");
        } else {
            return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
        }
    }

    @Transactional(readOnly = true)
    @GetMapping(path = "/getDeleted")
    public ResponseEntity<List<Immagine>> getImagesDeleted(@RequestParam("page") int page,
            @RequestParam("size") int size)
            throws ResourceNotFoundException, IllegalArgumentException {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
        Page<Immagine> pagedResult = immagineRepository.findByDeleted(pageable);
        if (pagedResult.hasContent()) {
            return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
        } else {
            throw new ResourceNotFoundException(
                    "Unable to retrieve the page: " + page + ". No images resource was found in the database");
        }
    }


    @Transactional(readOnly = true)
	@GetMapping(path = "/getListImage")
	public ResponseEntity<List<Immagine>> getImagesList() throws ResourceNotFoundException {
		List<Immagine> immages = immagineRepository.findByNotDeletedList();
		if (!immages.isEmpty()) {
			return new ResponseEntity<>(immages, HttpStatus.OK);
		} else {
			throw new ResourceNotFoundException("No images resource was found in the database");
		}
	}



    @PostMapping(path = "/{immId:\\d+}/add", consumes = "multipart/form-data")
	public ResponseEntity<Object> uploadImage(@PathVariable("immId") Long immId, @RequestParam("files") MultipartFile[] files)
			throws MethodArgumentNotValidException, IllegalArgumentException, IOException {
		
        Optional<Immobile> optional = immobileRepository.findById(immId);
        Immobile imm = optional.orElseThrow(
                () -> new ResourceNotFoundException("Unable to asign the image. The property resource with ID: "
                        + immId + " was not found in the database"));
        
        List<Long> ids = new ArrayList<>();
        
        for (MultipartFile file : files) {
            Immagine img = new Immagine(file.getBytes(), imm);
            img.setActive(true);
            immagineRepository.save(img);
            ids.add(img.getId());

            imm.addImmagine(img);
        }

        immobileRepository.save(imm);
        
        /*
         String message = "Image uploaded successfully";

        Map<String, Object> response = new HashMap<>();
        response.put("status", HttpStatus.OK.value());
        response.put("message", message);
        response.put("ids", ids);
         */

		//return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
        return ResponseEntity.status(HttpStatus.OK).body(ids);
	}


    @Transactional(readOnly = true)
    @GetMapping(path = "/{id:\\d+}/one")
    public ResponseEntity<Immagine> getImageById(@PathVariable("id") Long id)
            throws ResourceNotFoundException, IllegalArgumentException {

        Optional<Immagine> optional = immagineRepository.findById(id);
        Immagine categoria = optional.orElseThrow(
                () -> new ResourceNotFoundException("Unable to retrieve the resource. The image resource with ID: "
                        + id + " was not found in the database"));
        return ResponseEntity.ok().body(categoria);
    }

    @Transactional
    @PutMapping(path = "/update", consumes = "multipart/form-data")
    public ResponseEntity<Object> putImage(@RequestParam("files") MultipartFile[] files, @RequestParam("ids") String ids)
            throws ResourceNotFoundException, MethodArgumentNotValidException, IllegalArgumentException, IOException {

            List<Immagine> imgs = new ArrayList<>();
            String[] ids_ = ids.split(",");

            if (ids_.length != files.length) return ResponseEntity.status(HttpStatus.EXPECTATION_FAILED).body(new ApiResponse(HttpStatus.EXPECTATION_FAILED.value(), "the number of ids mismatch the number of images"));

            for (String id : ids_) {
                Long idx = Long.parseLong(id);

                Optional<Immagine> optional = immagineRepository.findByIdByNotDeleted(idx);
                if (optional.isPresent()) {
                    imgs.add(optional.get());
                } else {
                    throw new ResourceNotFoundException("Unable to perform the modification. The image resource with ID: " + id + " was not found in the database");
                }
            }

            int cnt = 0;
            
            for (Immagine img : imgs) {
                img.setPicByte(files[cnt++].getBytes());
                immagineRepository.save(img);
            }

            String message = "Image updated successfully";
            return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
    }

    @Transactional
    @DeleteMapping(path = "/{immagineId:\\d+}/delete")
    public ResponseEntity<Object> deleteImage(@PathVariable("immagineId") Long immagineId)
            throws ResourceNotFoundException, IllegalArgumentException, AccessDeniedException {

        Optional<Immagine> optional = immagineRepository.findByIdByNotDeleted(immagineId);
        if (optional.isPresent()) {
            immagineService.deleteImage(immagineId);

            String message = "Image has been deleted successfully";
            return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
        } else {
            throw new ResourceNotFoundException(
                    "Unable to perform the deletion. The image resource with ID: " + immagineId
                            + " was not found in the database");
        }
    }

    @Transactional
    @DeleteMapping(path = "/deleteAll")
    public ResponseEntity<ApiResponse> deleteImages() throws IllegalArgumentException, RuntimeException {

        List<Immagine> list = immagineRepository.findByNotDeletedList();
        if (!list.isEmpty()) {
            immagineService.deleteAllImages();
            String message = "Images have been deleted successfully";
            return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
        } else {
            throw new ResourceNotFoundException(
                    "Unable to perform the deletion. No images was not found in the database");
        }
    }

}
