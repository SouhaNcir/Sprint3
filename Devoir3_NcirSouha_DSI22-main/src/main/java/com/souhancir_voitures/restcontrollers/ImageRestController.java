package com.souhancir_voitures.restcontrollers;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.souhancir_voitures.entities.Image;
import com.souhancir_voitures.entities.Voiture;
import com.souhancir_voitures.service.ImageService;
import com.souhancir_voitures.service.VoitureService;

@RestController
@RequestMapping("/api/image")
@CrossOrigin(origins = "*")
public class ImageRestController {

	@Autowired
	ImageService imageService;

	@Autowired
	VoitureService voitureService;

    @RequestMapping(value = "/uploadFS/{id}", method = RequestMethod.POST)
    public void uploadImageFS(@RequestParam("image") MultipartFile file, @PathVariable("id") Long id)
            throws IOException {
        Voiture v = voitureService.getVoiture(id);
        v.setImagePath(id + ".jpg");
        
        // 1. On utilise "user.home" et on s'assure que le dossier existe
        java.nio.file.Path dossier = Paths.get(System.getProperty("user.home") + "/images/");
        if (!Files.exists(dossier)) {
            Files.createDirectories(dossier);
        }

        Files.write(Paths.get(System.getProperty("user.home") + "/images/" + v.getImagePath()), file.getBytes());
        voitureService.updateVoiture(v); // <- Utilisez updateVoiture si saveVoiture n'écrase pas l'ancien
    }

    @RequestMapping(value = "/loadfromFS/{id}", method = RequestMethod.GET, produces = MediaType.IMAGE_JPEG_VALUE)
    public byte[] getImageFS(@PathVariable("id") Long id) throws IOException {
        Voiture v = voitureService.getVoiture(id);
        
        // 2. On empêche l'erreur 500 si la voiture n'a pas encore d'image
        if (v.getImagePath() == null) {
            return new byte[0]; 
        }
        return Files.readAllBytes(Paths.get(System.getProperty("user.home") + "/images/" + v.getImagePath()));
    }

	@RequestMapping(value = "/upload", method = RequestMethod.POST)
	public Image uploadImage(@RequestParam("image") MultipartFile file) throws IOException {
		return imageService.uplaodImage(file);
	}

	@PostMapping(value = "/uplaodImageVoit/{idVoit}")
	public Image uploadMultiImages(@RequestParam("image") MultipartFile file, @PathVariable("idVoit") Long idVoit)
			throws IOException {
		return imageService.uplaodImageVoit(file, idVoit);
	}

	@RequestMapping(value = "/getImagesVoit/{idVoit}", method = RequestMethod.GET)
	public List<Image> getImagesProd(@PathVariable("idVoit") Long idVoit) throws IOException {
		return imageService.getImagesParVoit(idVoit);
	}

	@RequestMapping(value = "/get/info/{id}", method = RequestMethod.GET)
	public Image getImageDetails(@PathVariable("id") Long id) throws IOException {
		return imageService.getImageDetails(id);
	}

	@RequestMapping(value = "/load/{id}", method = RequestMethod.GET)
	public ResponseEntity<byte[]> getImage(@PathVariable("id") Long id) throws IOException {
		return imageService.getImage(id);
	}

	@RequestMapping(value = "/delete/{id}", method = RequestMethod.DELETE)
	public void deleteImage(@PathVariable("id") Long id) {
		imageService.deleteImage(id);
	}

	@RequestMapping(value = "/update", method = RequestMethod.PUT)
	public Image UpdateImage(@RequestParam("image") MultipartFile file) throws IOException {
		return imageService.uplaodImage(file);
	}
	
		
}


