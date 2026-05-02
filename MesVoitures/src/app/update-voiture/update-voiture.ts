import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { ActivatedRoute ,Router} from '@angular/router';
import { Voiture } from '../model/voiture.model';
import { VoitureService } from '../services/voiture-service';
import { Marque } from '../model/marque.model';
import { Image } from '../model/Image.model';


@Component({
  selector: 'app-update-voiture',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-voiture.html',
  styles: ``,
})
export class UpdateVoiture implements OnInit {
  currentVoiture = new Voiture();
  marques!:Marque[];
  updatedMarId!:number;
  myImage! : string;
  uploadedImage!: File;
  isImageUpdated: Boolean=false;
 


  constructor(private activatedRoute: ActivatedRoute,private router :Router,
    private voitureService: VoitureService
  ) {}

  ngOnInit(): void {
    this.voitureService.listeMarques().subscribe(marques => {
      console.log(marques);
      this.marques = marques;
    });

    this.voitureService.consulterVoiture(this.activatedRoute.snapshot.params['id']).subscribe(voiture => {
      this.currentVoiture = voiture;
      this.updatedMarId = this.currentVoiture.marque?.idMar ?? 0;
      
      // Formater la date pour le champ type="date" HTML5 (YYYY-MM-DD)
      if (this.currentVoiture.dateFabrication) {
        const dateStr = String(this.currentVoiture.dateFabrication);
        this.currentVoiture.dateFabrication = dateStr.split('T')[0] as any;
      }
      // Charger l'image de la voiture
      if (this.currentVoiture.image && this.currentVoiture.image.idImage) {
        this.voitureService.loadImage(this.currentVoiture.image.idImage).subscribe((img: Image) => {
          this.myImage = 'data:' + img.type + ';base64,' + img.image;
        });
      }
    });
  }
  onImageUpload(event: any) {
    if (event.target.files && event.target.files.length) {
      this.uploadedImage = event.target.files[0];
      this.isImageUpdated = true;
      const reader = new FileReader();
      reader.readAsDataURL(this.uploadedImage);
      reader.onload = () => { this.myImage = reader.result as string; };
    }
  }
  onAddImageVoiture() {
    if (!this.uploadedImage) {
      alert('Veuillez sélectionner une image avant de l\'ajouter.');
      return;
    }
    
    // Initialiser le tableau images s'il est vide ou indéfini
    if (!this.currentVoiture.images) {
      this.currentVoiture.images = [];
    }

    this.voitureService.uploadImageVoit(this.uploadedImage, this.uploadedImage.name, this.currentVoiture.idVoiture!).subscribe((img: Image) => {
      this.currentVoiture.images.push(img);
    });
  }
  supprimerImage(img: Image) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.voitureService.supprimerImage(img.idImage).subscribe(() => {
        //supprimer image du tableau currentProduit.images
        const index = this.currentVoiture.images.indexOf(img, 0);
        if (index > -1) {
          this.currentVoiture.images.splice(index, 1);
        }
      });



  }

  updateVoiture() {
    this.currentVoiture.marque = this.marques.find(mar => mar.idMar == this.updatedMarId)!;
    this.voitureService.updateVoiture(this.currentVoiture).subscribe(voit => {
      this.router.navigate(['/voitures']);
    }); 
  }


}
