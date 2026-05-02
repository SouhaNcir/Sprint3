import { Component ,OnInit} from '@angular/core';
import{ CommonModule } from '@angular/common';
import { Marque } from '../model/marque.model';
import { VoitureService } from '../services/voiture-service';
import { UpdateMarque } from '../update-marque/update-marque';
@Component({
  selector: 'app-liste-marques',
  imports: [CommonModule,UpdateMarque],
  templateUrl: './liste-marques.html',
  styles: ``,
})
export class ListeMarques implements OnInit {
  marques!: Marque[];
  updatedMarque: Marque = { idMar: 0, nomMar: '', paysOrigine: '' };
  ajout : boolean = true;

  constructor(private voitureService : VoitureService) { }

  ngOnInit(): void {
    this.voitureService.listeMarques().subscribe(marques => {
      this.marques = marques;
      console.log(marques);
    });
  }
  marqueUpdated(marque: Marque) {
    console.log("Marque updated event : ", marque);
    this.voitureService.ajouterMarque(marque).subscribe(() => {
      this.chargerMarques();
      this.updatedMarque = { idMar: 0, nomMar: '', paysOrigine: '' };
    });
  }

  updateMarque(marque: Marque) {
    this.updatedMarque = marque;
     this.ajout=false;
  }

  chargerMarques() {
    this.voitureService.listeMarques().subscribe(marques => {
      this.marques = marques;
      console.log(marques);
    });
  }


}
