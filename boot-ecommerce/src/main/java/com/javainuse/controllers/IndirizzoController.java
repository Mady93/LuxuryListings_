package com.javainuse.controllers;

import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;
import java.nio.file.AccessDeniedException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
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
import org.springframework.web.client.RestTemplate;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.javainuse.details.ApiResponse;
import com.javainuse.exceptions.ResourceNotFoundException;
import com.javainuse.repositories.IndirizzoRepository;
import com.javainuse.services.ServiceIndirizzo;
import com.javainuse.entities.Indirizzo;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/addresses", produces = "application/json")
public class IndirizzoController {

	private final IndirizzoRepository indirizzoRepository;
	private final ServiceIndirizzo indirizzoService;

	@Autowired
	public IndirizzoController(IndirizzoRepository indirizzoRepository, ServiceIndirizzo indirizzoService) {
		this.indirizzoRepository = indirizzoRepository;
		this.indirizzoService = indirizzoService;
	}

	@Transactional(readOnly = true)
	@GetMapping(path = "/count")
	public ResponseEntity<Integer> countAddresses() throws ResourceNotFoundException, IllegalArgumentException {
		Long count = indirizzoRepository.countByNotDeleted();
		if (count == 0) {
			throw new ResourceNotFoundException(
					"Unable to perform the count. No addresses resource was found in the database");
		} else {
			return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
		}
	}

	@Transactional(readOnly = true)
	@GetMapping(path = "/get")
	public ResponseEntity<List<Indirizzo>> getAddresses(@RequestParam("page") int page, @RequestParam("size") int size)
			throws ResourceNotFoundException, IllegalArgumentException {
		Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
		Page<Indirizzo> pagedResult = indirizzoRepository.findByNotDeleted(pageable);
		if (pagedResult.hasContent()) {
			return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
		} else {
			throw new ResourceNotFoundException(
					"Unable to retrieve the page: " + page + ". No addresses resource was found in the database");
		}
	}

	@Transactional(readOnly = true)
	@GetMapping(path = "/countDeleted")
	public ResponseEntity<Integer> countAddressesDeleted() throws ResourceNotFoundException, IllegalArgumentException {
		Long count = indirizzoRepository.countByDeleted();
		if (count == 0) {
			throw new ResourceNotFoundException(
					"Unable to perform the count. No addresses resource was found in the database");
		} else {
			return new ResponseEntity<>(count.intValue(), HttpStatus.OK);
		}
	}

	@Transactional(readOnly = true)
	@GetMapping(path = "/getDeleted")
	public ResponseEntity<List<Indirizzo>> getAddressesDeleted(@RequestParam("page") int page,
			@RequestParam("size") int size)
			throws ResourceNotFoundException, IllegalArgumentException {
		Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
		Page<Indirizzo> pagedResult = indirizzoRepository.findByDeleted(pageable);
		if (pagedResult.hasContent()) {
			return new ResponseEntity<>(pagedResult.getContent(), HttpStatus.OK);
		} else {
			throw new ResourceNotFoundException(
					"Unable to retrieve the page: " + page + ". No addresses resource was found in the database");
		}
	}

	@Transactional
	@PostMapping(path = "/add", consumes = "application/json")
	public ResponseEntity<Object> postIndirizzo(@RequestBody @Valid Indirizzo indirizzo)
			throws MethodArgumentNotValidException, IllegalArgumentException, DataIntegrityViolationException {

		indirizzo.setActive(true);
		Indirizzo savedIndirizzo = indirizzoRepository.save(indirizzo);

		//String message = "Address created successfully";
		//return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse(HttpStatus.CREATED.value(), message));

		return ResponseEntity.status(HttpStatus.CREATED).body(savedIndirizzo);


	}

	@Transactional(readOnly = true)
	@GetMapping(path = "/{id:\\d+}/one")
	public ResponseEntity<Indirizzo> getAddressById(@PathVariable("id") Long id)
			throws ResourceNotFoundException, IllegalArgumentException {

		Optional<Indirizzo> optional = indirizzoRepository.findById(id);
		Indirizzo categoria = optional.orElseThrow(
				() -> new ResourceNotFoundException("Unable to retrieve the resource. The address resource with ID: "
						+ id + " was not found in the database"));
		return ResponseEntity.ok().body(categoria);
	}

	@Transactional
	@PutMapping(path = "/update/{id:\\d+}", consumes = "application/json")
	public ResponseEntity<Object> putAddress(@PathVariable("id") Long id, @RequestBody @Valid Indirizzo indirizzo)
			throws ResourceNotFoundException, MethodArgumentNotValidException, IllegalArgumentException {

		Optional<Indirizzo> optional = indirizzoRepository.findByIdByNotDeleted(id);
		if (optional.isPresent()) {
			Indirizzo existing = optional.get();

			existing.setVia(indirizzo.getVia());
			existing.setCivico(indirizzo.getCivico());
			existing.setProvincia(indirizzo.getProvincia());
			existing.setRegione(indirizzo.getRegione());
			existing.setCap(indirizzo.getCap());
			existing.setCitta(indirizzo.getCitta());

			indirizzoRepository.save(existing);

			String message = "Address updated successfully";
			return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
		} else {
			throw new ResourceNotFoundException("Unable to perform the modification. The address resource with ID: "
					+ id + " was not found in the database");
		}
	}

	@Transactional
	@DeleteMapping(path = "/{indirizzoId:\\d+}/delete")
	public ResponseEntity<Object> deleteAddress(@PathVariable("indirizzoId") Long indirizzoId)
			throws ResourceNotFoundException, IllegalArgumentException, AccessDeniedException {

		Optional<Indirizzo> optional = indirizzoRepository.findByIdByNotDeleted(indirizzoId);
		if (optional.isPresent()) {
			indirizzoService.deleteAddress(indirizzoId);

			String message = "Address has been deleted successfully";
			return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
		} else {
			throw new ResourceNotFoundException(
					"Unable to perform the deletion. The address resource with ID: " + indirizzoId
							+ " was not found in the database");
		}
	}

	@Transactional
	@DeleteMapping(path = "/deleteAll")
	public ResponseEntity<ApiResponse> deleteAddresses() throws IllegalArgumentException, RuntimeException {

		List<Indirizzo> list = indirizzoRepository.findByNotDeletedList();
		if (!list.isEmpty()) {
			indirizzoService.deleteAllAddresses();
			String message = "Addresses have been deleted successfully";
			return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse(HttpStatus.OK.value(), message));
		} else {
			throw new ResourceNotFoundException(
					"Unable to perform the deletion. No addresses was not found in the database");
		}
	}

	@GetMapping(path = "/autocompleteCityName/{cityName}")
	public ResponseEntity<String> getCityInfo(@PathVariable("cityName") String cityName)
			throws IllegalArgumentException, RuntimeException {

		RestTemplate restTemplate = new RestTemplate();

		String url = "https://www.immobiliare.it/api/geography/city-autocomplete?idNaz=IT&qs=" + cityName
				+ "&maxRes=10";

		ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, null, String.class);
		String responseBody = response.getBody();

		return ResponseEntity.status(HttpStatus.OK).body(responseBody);

	}


	@PostMapping(path = "/localizeAddress")
	public ResponseEntity<String> localizeAddress(@RequestBody String body) throws IllegalArgumentException, RuntimeException, JsonMappingException, JsonProcessingException, UnsupportedEncodingException {

		ObjectMapper om = new ObjectMapper();
		Map<String, Object> jsonMap = om.readValue(body, Map.class);

		String road = (String) jsonMap.get("road");
		String num = (String) jsonMap.get("num");
		String city = (String) jsonMap.get("city");
		String region = (String) jsonMap.get("region");
		String param = road + ", " + num + " " + city + " " + region + " Italia";
		param = URLEncoder.encode(param, "UTF-8");

		RestTemplate restTemplate = new RestTemplate();
		HttpHeaders headers = new HttpHeaders();

		// Aggiungere gli header necessari
		headers.add("Referer", "https://www.immobiliare.it");

		HttpEntity<String> requestEntity = new HttpEntity<>(headers);

		String url = "https://geo.immobiliare.it/v1/geocoder/geocode?q=" + param + "&city=" + city
				+ "&language=it-IT&key=immobiliare";

		ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, requestEntity, String.class);
		String responseBody = response.getBody();



		JsonNode jsonNode = om.readTree(responseBody);

		String cap = "";
		for (JsonNode jn : jsonNode.get("results").get(0).withArray("address_components")) {
			for (JsonNode ele : jn.withArray("types")) {
				if (ele.asText().equals("postal_code")) {
					cap = jn.get("short_name").asText();
				}
			}
		}

		jsonNode = jsonNode.get("results").get(0).get("geometry").get("location");
		String lat = jsonNode.get("lat").asText();
		String lon = jsonNode.get("lng").asText();

		Map<String, Object> jsonResponse = new HashMap<>();
		jsonResponse.put("cap", cap);
		jsonResponse.put("lat", lat);
		jsonResponse.put("lon", lon);

		responseBody = om.writeValueAsString(jsonResponse);
		return ResponseEntity.status(HttpStatus.OK).body(responseBody);


	}



	@PostMapping(path = "/getMapByCoordinates")
	public ResponseEntity<String> getAddressMap(@RequestBody String body) throws IllegalArgumentException,
			RuntimeException, JsonMappingException, JsonProcessingException, UnsupportedEncodingException {

		ObjectMapper om = new ObjectMapper();
		Map<String, Object> jsonMap = om.readValue(body, Map.class);

		String lat = jsonMap.get("lat").toString();
		String lon = jsonMap.get("lon").toString();
		String zoom = jsonMap.get("zoom").toString();


		String url = "https://maps.im-cdn.it/static?zoom=" + zoom + "&size=760x430&type=marker&markers=icon%3A%2Fstatic%2Fproperty-manager%2Fimages%2Fmap-marker___d6aa5b3f.png%7C" + lat + "%2C" + lon;


		RestTemplate restTemplate = new RestTemplate();
		HttpHeaders headers = new HttpHeaders();
		HttpEntity<String> requestEntity = new HttpEntity<>(headers);
		headers.add("Host", "maps.im-cdn.it");
		headers.add("Referer", "https://www.immobiliare.it/");
		requestEntity = new HttpEntity<>(headers);

		ResponseEntity<byte[]> mapResponse = restTemplate.exchange(url, HttpMethod.GET, requestEntity, byte[].class);
		byte[] mapImage = mapResponse.getBody();

		Map<String, Object> jsonResponse = new HashMap<>();
		jsonResponse.put("img", mapImage);

		String responseBody = om.writeValueAsString(jsonResponse);
		return ResponseEntity.status(HttpStatus.OK).body(responseBody);

	}

}
