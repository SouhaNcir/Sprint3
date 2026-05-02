import { Component,OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Voiture } from '../model/voiture.model';
import { VoitureService } from '../services/voiture-service';
import { Auth } from '../services/auth.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Image } from '../model/Image.model';

@Component({
  selector: 'app-voitures',
  imports: [CommonModule,RouterLink,DatePipe],
  templateUrl:'./voitures.html',
})
export class Voitures implements OnInit {
  apiurl:string='http://localhost:8091/voitures/api';


  voitures ?:Voiture[] ;

  constructor(private voitureService: VoitureService, public authService: Auth) {
  }
  ngOnInit(): void {
    this.chargerVoitures();
  }

  chargerVoitures() {
    this.voitureService.listeVoiture().subscribe(
      vs => {
        this.voitures = vs;
        this.voitures.forEach((voit) => {
          // Si on a l'image dans la base de données (ancienne méthode en Base64)
          if (voit.image && voit.image.idImage) {
            this.voitureService.loadImage(voit.image.idImage).subscribe((img:Image) => {
              voit.imageStr = 'data:' + img.type + ';base64,' + img.image;
            });
          } else if (voit.images && voit.images.length > 0) {
            this.voitureService.loadImage(voit.images[0].idImage).subscribe((img:Image) => {
              voit.imageStr = 'data:' + img.type + ';base64,' + img.image;
            });
          } else {
            // Sinon, on assume qu'elle est sur le File System (nouvelle méthode)
            this.voitureService.loadImagePath(voit.idVoiture!).subscribe({
              next: (res: Blob) => {
                const reader = new FileReader();
                reader.readAsDataURL(res);
                reader.onloadend = () => {
                  voit.imageStr = reader.result as string;
                };
              },
              error: (err: any) => {
                // Pas d'image trouvée : on met un petit pixel transparent en data URI silencieux
                voit.imageStr = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
              }
            });
          }
        });
      },
      error => {
        console.error('Erreur lors du chargement des voitures:', error);
      }
    );
  }

  supprimerVoiture(v: Voiture) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf) {
      this.voitureService.supprimerVoiture(v.idVoiture!).subscribe(() => {
        console.log("voiture supprimée");
        this.chargerVoitures();
      });
    }
  }

}