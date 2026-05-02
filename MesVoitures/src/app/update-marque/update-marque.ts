import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Marque } from '../model/marque.model';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-update-marque',
  imports: [FormsModule],
  templateUrl: './update-marque.html',
  styles: ``,
})
export class UpdateMarque {
  @Input() 
  marque!: Marque;

  @Input()
  ajout!: boolean;

  @Output()
  marqueUpdated = new EventEmitter<Marque>();

  ngOnInit(): void {
    console.log("ngOnInit du composant UpdateMarque ",this.marque);
  }
  saveMarque(){
    this.marqueUpdated.emit(this.marque);
  }

}
