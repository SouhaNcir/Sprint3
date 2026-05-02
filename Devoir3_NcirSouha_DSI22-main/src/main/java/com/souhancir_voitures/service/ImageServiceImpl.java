package com.souhancir_voitures.service;



import java.io.IOException;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.souhancir_voitures.entities.Image;
import com.souhancir_voitures.entities.Voiture;
import com.souhancir_voitures.repos.ImageRepository;
import com.souhancir_voitures.repos.VoitureRepository;

@Service
public class ImageServiceImpl implements ImageService {

	@Autowired
	ImageRepository imageRepository;

	@Autowired
	VoitureService voitureService;
	
	@Autowired
	VoitureRepository voitureRepository;

	@Override
	public Image uplaodImage(MultipartFile file) throws IOException {
		/*
		 * Ce code commenté est équivalent au code utilisant le design pattern Builder
		 * Image image = new Image(null, file.getOriginalFilename(),
		 * file.getContentType(), file.getBytes(), null); return
		 * imageRepository.save(image);
		 */
		return imageRepository.save(Image.builder().name(file.getOriginalFilename()).type(file.getContentType())
				.image(file.getBytes()).build());
	}

	@Override
	public Image getImageDetails(Long id) throws IOException {
		final Optional<Image> dbImage = imageRepository.findById(id);
		return Image.builder().idImage(dbImage.get().getIdImage()).name(dbImage.get().getName())
				.type(dbImage.get().getType()).image(dbImage.get().getImage()).build();
	}

	@Override
	public ResponseEntity<byte[]> getImage(Long id) throws IOException {
		final Optional<Image> dbImage = imageRepository.findById(id);
		return ResponseEntity.ok().contentType(MediaType.valueOf(dbImage.get().getType()))
				.body(dbImage.get().getImage());
	}

	@Override
	public Image uplaodImageVoit(MultipartFile file,Long idvoit) 
	throws IOException {
			Voiture v = new Voiture();
			v.setIdVoiture(idvoit);
	return imageRepository.save(Image.builder()
	 .name(file.getOriginalFilename())
	 .type(file.getContentType())
	 .image(file.getBytes())
	 .voiture(v).build() );
	}

	@Override
	public List<Image> getImagesParVoit(Long idvoit) {
		Voiture p = voitureRepository.findById(idvoit).get();
			return p.getImages();
	}

	@Override
	public void deleteImage(Long id) {
		imageRepository.deleteById(id);
		
	}
}