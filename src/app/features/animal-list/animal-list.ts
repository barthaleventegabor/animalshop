import { Component, inject } from '@angular/core';
import { Allat, Base } from '../../shared/services/base';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-animal-list',
  imports: [FormsModule],
  templateUrl: './animal-list.html',
  styleUrl: './animal-list.css',
})
export class AnimalList {

  private animalService = inject(Base);

  allatok = this.animalService.allatok;
  loading = this.animalService.loading; 
  error = this.animalService.error;

  newAnimal : Omit<Allat, 'id'> = {
    name: '',
    type: '',
    price: 0
  };

  refresh() {
    this.animalService.loadAll();
  }

  ngOnInit() {
    this.refresh();
  }

  deleteAnimal(animal : Allat){
    if(animal.id) this.animalService.deleteAnimal(animal);
  }

  putAnimal(animal : Allat){
    if(!animal.id) return;
    this.animalService.putAnimal(animal);
  }

  postAnimal(){
    this.animalService.addAnimal(this.newAnimal);
    this.newAnimal = {
      name: '',
      type: '',
      price: 0
    };
  }


}
