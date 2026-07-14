import { Injectable } from '@angular/core';
import app from './firebase-config';
import { getFirestore, collection, addDoc } from "firebase/firestore";

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  db = getFirestore(app);

  constructor() {}

  async guardarVisitante(nombre: string, correo: string) {
    try {
      const docRef = await addDoc(collection(this.db, "visitantes"), {
        nombre: nombre,
        correo: correo,
        fecha: new Date()
      });
      console.log("Guardado con ID: ", docRef.id);
    } catch (e) {
      console.error("Error: ", e);
    }
  }
}