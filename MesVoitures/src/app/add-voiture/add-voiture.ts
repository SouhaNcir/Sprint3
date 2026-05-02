import { Component , OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Voiture } from '../model/voiture.model';
import { VoitureService } from '../services/voiture-service';
import { Marque } from '../model/marque.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Image } from '../model/Image.model';

@Component({
  selector: 'app-add-voiture',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-voiture.html',
  styleUrl: './add-voiture.css',
})
export class AddVoiture implements OnInit{
  newVoiture = new Voiture();
  Marques!: Marque[] ;
  newIdMar!:number;
  newMarque!:Marque;
  message!: string ;
  uploadedImage!: File;
  imagePath: any;


  constructor(private voitureService: VoitureService,
    private router: Router) { }

  ngOnInit(): void {
    this.voitureService.listeMarques().subscribe(mars => {
      console.log(mars);
      this.Marques = mars;
    });
  }
  onImageUpload(event: any) {
    this.uploadedImage = event.target.files[0];
    var reader = new FileReader();
    reader.readAsDataURL(this.uploadedImage);
    reader.onload = (_event) => { this.imagePath = reader.result; }
  }

  addVoiture() {
    this.newVoiture.marque = this.Marques.find(mar => mar.idMar == this.newIdMar)!;
    this.voitureService
      .ajouterVoiture(this.newVoiture)
      .subscribe((voit) => {
        this.voitureService
          .uploadImageFS(this.uploadedImage, this.uploadedImage.name, voit.idVoiture!)
          .subscribe((response: any) => {});
        this.router.navigate(['voitures']);
      });
  }
}