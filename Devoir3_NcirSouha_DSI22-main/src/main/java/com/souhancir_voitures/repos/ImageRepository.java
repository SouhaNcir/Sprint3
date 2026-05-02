package com.souhancir_voitures.repos;


import org.springframework.data.jpa.repository.JpaRepository;

import com.souhancir_voitures.entities.Image;

public interface ImageRepository  extends JpaRepository<Image , Long>{

}
