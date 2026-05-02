import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Voiture } from '../model/voiture.model';
import { VoitureService } from '../services/voiture-service';
import { Marque } from '../model/marque.model';

@Component({
  selector: 'app-recherche-par-marque',
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-marque.html',
  styles: ``,
})
export class RechercheParMarque implements OnInit {
  voitures: Voiture[] = [];
  marques: Marque[] = [];
  idMarque = 0;

  constructor(private voitureService: VoitureService) {}

  ngOnInit(): void {
    this.voitureService.listeMarques().subscribe(marques => {
      this.marques = marques;
      console.log(marques);
    });

    this.voitureService.listeVoiture().subscribe(vs => {
      this.voitures = vs;
    });
  }

  onChange(): void {
    if (this.idMarque === 0) {
      this.voitureService.listeVoiture().subscribe(vs => {
        this.voitures = vs;
      });
      return;
    }

    this.voitureService.rechercherParMarque(this.idMarque).subscribe(
      vs => {
        this.voitures = vs;
      },
      error => {
        console.error('Erreur recherche par marque:', error);
        this.voitures = [];
      }
    );
  }

}
