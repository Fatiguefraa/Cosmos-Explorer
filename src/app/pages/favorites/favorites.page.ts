import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/* Importación de componentes visuales de Ionic */
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, 
  IonList, IonItem, IonThumbnail, IonLabel, 
  IonButton, IonIcon, IonButtons, IonBackButton, IonImg 
} from '@ionic/angular/standalone';

/* Importación de iconos */
import { addIcons } from 'ionicons';
import { trash, trashOutline, planetOutline, homeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  standalone: true,

  /* Módulos y componentes usados en la vista */
  imports: [
    CommonModule, 
    FormsModule, 
    IonContent, IonHeader, IonTitle, IonToolbar, 
    IonList, IonItem, IonThumbnail, IonLabel, 
    IonButton, IonIcon, IonButtons, IonBackButton, IonImg
  ]
})
export class FavoritesPage {

  /* Arreglo donde se almacenan las fotos favoritas */
  savedPhotos: any[] = [];

  constructor() { 
    /* Registro de iconos para poder usarlos en la vista */
    addIcons({
      homeOutline,
      trash,
      planetOutline,
      trashOutline
    });
  }

  /* Método del ciclo de vida:
     se ejecuta cada vez que el usuario
     entra a la pantalla de favoritos */
  ionViewWillEnter() {
    this.loadFavorites();
  }

  /* Carga las fotos guardadas desde LocalStorage */
  loadFavorites() {
    const data = localStorage.getItem('myFavorites');

    /* Si existen datos, se convierten de JSON a objeto,
       si no, se asigna un arreglo vacío */
    this.savedPhotos = data ? JSON.parse(data) : [];
  }

  /* Elimina una foto de la lista de favoritos */
  deletePhoto(photoToDelete: any) {

    /* Se filtra el arreglo quitando la imagen seleccionada */
    this.savedPhotos = this.savedPhotos.filter(
      p => p.img_src !== photoToDelete.img_src
    );

    /* Se guarda la lista actualizada en LocalStorage */
    localStorage.setItem(
      'myFavorites',
      JSON.stringify(this.savedPhotos)
    );
  }
}
