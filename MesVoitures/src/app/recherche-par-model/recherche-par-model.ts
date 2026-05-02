import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Voiture } from '../model/voiture.model';
import { VoitureService } from '../services/voiture-service';

@Component({
  selector: 'app-recherche-par-model',
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-model.html',
  styles: ``,
})
export class RechercheParModel implements OnInit {
  searchTerm = '';
  allVoitures: Voiture[] = [];
  voitures: Voiture[] = [];

  constructor(private voitureService: VoitureService) {}

  ngOnInit(): void {
    this.voitureService.listeVoiture().subscribe(vs => {
      console.log(vs);
      this.allVoitures = vs;
      this.voitures = vs;
    });
  }

  onKeyUp(filterText: string): void {
    this.searchTerm = filterText;
    const critere = filterText.trim().toLowerCase();

    if (!critere) {
      this.voitures = this.allVoitures;
      return;
    }

    this.voitures = this.allVoitures.filter(item =>
      (item.modele ?? '').toLowerCase().includes(critere)
    );
  }

}
