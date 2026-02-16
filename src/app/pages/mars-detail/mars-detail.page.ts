import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/* Componentes visuales de Ionic usados en la vista */
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonButton, IonIcon, IonBackButton, IonButtons, 
  IonImg, IonCardContent, IonSpinner 
} from '@ionic/angular/standalone';

/* Servicio encargado de manejar los datos de la NASA */
import { NasaService } from 'src/app/services/nasa.service';

/* Registro de iconos */
import { addIcons } from 'ionicons';
import { star, starOutline, arrowBack, arrowForward } from 'ionicons/icons';

@Component({
  selector: 'app-mars-detail',
  templateUrl: './mars-detail.page.html',
  styleUrls: ['./mars-detail.page.scss'],
  standalone: true,

  /* Módulos y componentes que utiliza esta pantalla */
  imports: [
    IonSpinner,
    CommonModule,
    FormsModule,
    IonButtons,
    IonBackButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonImg
  ]
})
export class MarsDetailPage implements OnInit {

  /* Arreglo con todas las fotos recibidas */
  photos: any[] = [];

  /* Índice de la foto actual */
  currentIndex: number = 0;

  /* 
    Objeto normalizado que se usa directamente en el HTML.
    Esto evita errores cuando la estructura de datos cambia.
  */
  currentPhoto: any = {
    id: '',
    img_src: '',
    title: '',
    description: '',
    creator: ''
  };

  /* Indica si la imagen actual está en favoritos */
  isFavorite: boolean = false;

  constructor(private nasaService: NasaService) { 
    /* Registro de iconos usados en la interfaz */
    addIcons({ star, starOutline, arrowBack, arrowForward });
  }

  /* Método del ciclo de vida que se ejecuta al cargar la pantalla */
  ngOnInit() {

    /* Se obtiene la foto seleccionada desde el servicio */
    const data = this.nasaService.getSelectedPhoto();
    console.log('Datos recibidos en detalle:', data);

    if (data) {
      /* 
        Convertimos los datos a un arreglo para permitir
        la navegación entre imágenes (siguiente / anterior)
      */
      this.photos = Array.isArray(data) ? data : [data];

      /* Cargamos la primera imagen */
      this.updateCurrentPhoto();
    }
  }

  /* Actualiza la foto actual según el índice */
  updateCurrentPhoto() {
    if (!this.photos || this.photos.length === 0) return;

    const item = this.photos[this.currentIndex];
    if (!item) return;

    /* 
      NORMALIZACIÓN DE DATOS
      Aquí se manejan dos posibles estructuras:
      - Datos crudos provenientes de la API de la NASA
      - Datos ya procesados (por ejemplo desde Favoritos)
    */
    if (item.data && Array.isArray(item.data)) {
      /* Estructura original de la API */
      this.currentPhoto = {
        id: item.data[0]?.nasa_id || '',
        img_src: item.links?.[0]?.href || '',
        title: item.data[0]?.title || 'Mars Discovery',
        description: item.data[0]?.description || 'No description available',
        creator: item.data[0]?.secondary_creator || 'NASA Archive'
      };
    } else {
      /* Estructura ya normalizada */
      this.currentPhoto = item;
    }

    /* Verificamos si la imagen está guardada como favorita */
    this.checkIfFavorite();
  }

  /* Comprueba si la imagen actual ya está en favoritos */
  checkIfFavorite() {
    const favorites = JSON.parse(localStorage.getItem('myFavorites') || '[]');

    /* Se compara usando el ID único de la imagen */
    this.isFavorite = favorites.some(
      (f: any) => f.id === this.currentPhoto.id
    );
  }

  /* Agrega o elimina la imagen actual de favoritos */
  addToFavorites() {
    let favorites = JSON.parse(localStorage.getItem('myFavorites') || '[]');

    /* Buscamos si la imagen ya existe */
    const index = favorites.findIndex(
      (f: any) => f.id === this.currentPhoto.id
    );

    if (index === -1) {
      /* Agregar a favoritos */
      favorites.push(this.currentPhoto);
      this.isFavorite = true;
      console.log('Guardado en myFavorites');
    } else {
      /* Quitar de favoritos */
      favorites.splice(index, 1);
      this.isFavorite = false;
      console.log('Eliminado de myFavorites');
    }

    /* Guardamos los cambios en LocalStorage */
    localStorage.setItem('myFavorites', JSON.stringify(favorites));
  }

  /* Navega a la siguiente imagen */
  nextPhoto() {
    if (this.currentIndex < this.photos.length - 1) {
      this.currentIndex++;
      this.updateCurrentPhoto();
    }
  }

  /* Navega a la imagen anterior */
  previousPhoto() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateCurrentPhoto();
    }
  }
}
