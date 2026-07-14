import { Component } from '@angular/core';
import { FirebaseService } from '../firebase.service';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class HomePage {

  nombre: string = '';
  correo: string = '';

  constructor(private firebaseService: FirebaseService) {}

  guardar() {
    this.firebaseService.guardarVisitante(this.nombre, this.correo);
    this.nombre = '';
    this.correo = '';
  }
}