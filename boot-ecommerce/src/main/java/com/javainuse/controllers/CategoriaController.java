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
import com.javainuse.entities.Categoria;
import com.javainuse.exceptions.ResourceNotFoundException;
import com.javainuse.repositories.CategoriaRepository;
import com.javainuse.services.ServiceCategoria;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/categories", produces = "application/json")
public class CategoriaController {

    private final CategoriaRepository categoriaRepository;
	private final ServiceCategoria categoriaService;

     @Autowired
	public CategoriaController(CategoriaRepository categoriaRepository,ServiceCategoria categoriaService) {
		this.categoriaRepository = categoriaRepository;
        this.categoriaService = categoriaService;
	}

    @Transactional(readOnly = true)
     @GetMapping(path = "/count")
	public ResponseEntity<Integer> countCategories() throws ResourceNotFoundException, IllegalArgumentException {
		Long count = categoriaRepository.countByNotDeleted();
		if (count == 0) {
			throw new ResourceNotFoundException(
					"Unable to perform the count. No categories resource was found in the database");
		} else {
			return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
		}
	}

    @Transactional(readOnly = true)
	 @GetMapping(path = "/get")
	public ResponseEntity<List<Categoria>> getCategories(@RequestParam("page") int page, @RequestParam("size") int size)
			throws ResourceNotFoundException, IllegalArgumentException {
		Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
		Page<Categoria> pagedResult = categoriaRepository.findByNotDeleted(pageable);
		if (pagedResult.hasContent()) {
			return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
		} else {
			throw new ResourceNotFoundException(
					"Unable to retrieve the page: " + page + ". No categories resource was found in the database");
		}
	}

	@Transactional(readOnly = true)
	@GetMapping(path = "/getList")
	public ResponseEntity<List<Categoria>> getCategories() throws ResourceNotFoundException {
		List<Categoria> categories = categoriaRepository.findByNotDeletedList();
		if (!categories.isEmpty()) {
			return new ResponseEntity<>(categories, HttpStatus.OK);
		} else {
			throw new ResourceNotFoundException("No categories resource was found in the database");
		}
	}

    @Transactional(readOnly = true)
	 @GetMapping(path = "/countDeleted")
	public ResponseEntity<Integer> countCategoriesDeleted() throws ResourceNotFoundException, IllegalArgumentException {
		Long count = categoriaRepository.countByDeleted();
		if (count == 0) {
			throw new ResourceNotFoundException(
					"Unable to perform the count. No categories resource was found in the database");
		} else {
			return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
		}
	}

    @Transactional(readOnly = true)
	 @GetMapping(path = "/getDeleted")
	public ResponseEntity<List<Categoria>> getCategoriesDeleted(@RequestParam("page") int page, @RequestParam("size") int size)
			throws ResourceNotFoundException, IllegalArgumentException {
		Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
		Page<Categoria> pagedResult = categoriaRepository.findByDeleted(pageable);
		if (pagedResult.hasContent()) {
			return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
		} else {
			throw new ResourceNotFoundException(
					"Unable to retrieve the page: " + page + ". No categories resource was found in the database");
		}
	}

     @Transactional
     @PostMapping(path = "/add", consumes = "application/json")
     public ResponseEntity<Object> postCategoryAdmin(@RequestBody @Valid Categoria categoria)
             throws MethodArgumentNotValidException, IllegalArgumentException, DataIntegrityViolationException {
                  
             categoria.setActive(true);
             Categoria savedCategoria = categoriaRepository.save(categoria);

             //String message = "Category created successfully";
             //return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse(HttpStatus.CREATED.value(), message));

			 return ResponseEntity.status(HttpStatus.CREATED).body(savedCategoria);
     
         } 
     

	@Transactional(readOnly = true)
	@GetMapping(path = "/{id:\\d+}/one")
	public ResponseEntity<Categoria> getCategoryById(@PathVariable("id") Long id)
			throws ResourceNotFoundException, IllegalArgumentException {

		Optional<Categoria> optional = categoriaRepository.findById(id);
		Categoria categoria = optional.orElseThrow(
				() -> new ResourceNotFoundException("Unable to retrieve the resource. The category resource with ID: "
						+ id + " was not found in the database"));
		return ResponseEntity.ok().body(categoria);
	}

	

	
	@Transactional(readOnly = true)
	@GetMapping(path = "/oneByType")
	public ResponseEntity<Categoria> getCategoryByTipo(@RequestParam("cat") String cat)
			throws ResourceNotFoundException, IllegalArgumentException {
				String c = cat.replace('_', ' ');		

		Optional<Categoria> optional = categoriaRepository. findIdByType(c);
		Categoria categoria = optional.orElseThrow(
				() -> new ResourceNotFoundException("Unable to retrieve the resource. The category resource with type: "
						+cat+ " was not found in the database"));
		return ResponseEntity.ok().body(categoria);
	}


	
    @Transactional
	@PutMapping(path = "/update/{id:\\d+}", consumes = "application/json")
	public ResponseEntity<Object> putCategory(@PathVariable("id") Long id, @RequestBody @Valid Categoria categoria)
			throws ResourceNotFoundException, MethodArgumentNotValidException, IllegalArgumentException {

		Optional<Categoria> optional = categoriaRepository.findByIdByNotDeleted(id);
		if (optional.isPresent()) {
			Categoria existing = optional.get();

			
			if (existing.getId().equals(categoria.getId()) && existing.getType().equals(categoria.getType())) {
				
				categoriaRepository.save(existing);

				String message = "Category updated successfully";
				return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
			} else {
				
				if (!existing.getType().equals(categoria.getType())) {
					
					if (categoriaRepository.existsByTypeActive(categoria.getType())) {
						return ResponseEntity.status(HttpStatus.CONFLICT)
								.body(new ApiResponse(HttpStatus.CONFLICT.value(), "Type already exist"));
					}
				}

				existing.setType(categoria.getType());
				
				categoriaRepository.save(existing);

				String message = "Category updated successfully";
				return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
			}
		} else {
			throw new ResourceNotFoundException("Unable to perform the modification. The category resource with ID: "
					+ id + " was not found in the database");
		}
	}
     
@Transactional
@DeleteMapping(path = "/{categoriaId:\\d+}/delete")
public ResponseEntity<Object> deleteCategory(@PathVariable("categoriaId") Long categoriaId)
        throws ResourceNotFoundException, IllegalArgumentException, AccessDeniedException {

    Optional<Categoria> optional = categoriaRepository.findByIdByNotDeleted(categoriaId);
    if (optional.isPresent()) {
        categoriaService.deleteCategory(categoriaId);

        String message = "Category has been deleted successfully";
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
    } else {
        throw new ResourceNotFoundException("Unable to perform the deletion. The category resource with ID: " + categoriaId
                + " was not found in the database");
    }
}


@Transactional
@DeleteMapping(path = "/deleteAll")
public ResponseEntity<ApiResponse> deleteCategories() throws IllegalArgumentException, RuntimeException {
 
    List<Categoria> list = categoriaRepository.findByNotDeletedList();
    if (!list.isEmpty()) {
        categoriaService.deleteAllCategories();
        String message = "Categories have been deleted successfully";
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
    } else {
        throw new ResourceNotFoundException("Unable to perform the deletion. No categories was not found in the database");
    }
}




}
