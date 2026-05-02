package com.souhancir_voitures.restcontrollers;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.souhancir_voitures.dto.VoitureDTO;
import com.souhancir_voitures.entities.Marque;
import com.souhancir_voitures.entities.Voiture;
import com.souhancir_voitures.service.VoitureService;

import lombok.AllArgsConstructor;


@RestController
@RequestMapping("/api") // L'URL de base est juste "/api"
@CrossOrigin
@AllArgsConstructor
public class VoitureRestController {
	//@Autowired
	private final VoitureService voitureService;
	
	@RequestMapping(path="all",method = RequestMethod.GET)
	public List<Voiture> getAllVoitures() {
		return voitureService.getAllVoitures();
	} 	
	
	@RequestMapping(value="getbyid/{id}", method = RequestMethod.GET)
	public Voiture getVoitureById(@PathVariable("id") Long id) {	
		return voitureService.getVoiture(id);
    }
	
	@RequestMapping(path="addvoit",method = RequestMethod.POST)
	public Voiture createVoiture(@RequestBody Voiture voiture) {
		return voitureService.saveVoiture(voiture);
	}
	
	@RequestMapping(path="updatevoit",method = RequestMethod.PUT)
	public Voiture updateVoiture(@RequestBody Voiture voiture) {
		return voitureService.updateVoiture(voiture);
	}
	
	@RequestMapping(value="/delvoit/{id}", method = RequestMethod.DELETE)
	public void deleteVoiture(@PathVariable("id") Long id) {
		voitureService.deleteVoitureById(id);
	}
	
	
	@RequestMapping(value="/voitMar/{idMar}", method = RequestMethod.GET)
	public List<Voiture> getVoituresByMarId(@PathVariable("idMar") Long idMar) {
		return voitureService.findByMarqueIdMar(idMar);
	}
	@RequestMapping(value="/voitByModel/{model}", method = RequestMethod.GET)
	public List<Voiture> getVoituresByModelContains(@PathVariable("model") String model) {
		return voitureService.findByModele(model);
	}
	

	

}
