import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

/* Servicio que centraliza el consumo de la API de la NASA */
import { NasaService } from 'src/app/services/nasa.service';

/* 
  Componentes visuales de Ionic usados en esta pantalla.
  Se importa IonIcon para poder mostrar iconos (estrella).
*/
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, 
  IonGrid, IonRow, IonCol, IonImg, IonCardHeader, 
  IonCardTitle, IonCardSubtitle, IonButton, IonButtons, 
  IonBackButton, IonSpinner, IonIcon
} from '@ionic/angular/standalone';

/* Registro de iconos */
import { addIcons } from 'ionicons';
import { star, starOutline } from 'ionicons/icons';

@Component({
  selector: 'app-mars-gallery',
  templateUrl: './mars-gallery.page.html',
  styleUrls: ['./mars-gallery.page.scss'],
  standalone: true,

  /* Componentes y módulos que utiliza esta vista */
  imports: [
    IonSpinner,
    IonBackButton,
    IonButtons,
    IonButton,
    IonIcon,
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonGrid,
    IonRow,
    IonCol,
    IonImg,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    RouterLink
  ]
})
export class MarsGalleryPage implements OnInit {

  /* Arreglo donde se almacenan las fotos obtenidas de la API */
  photos: any[] = [];

  /* Rover seleccionado por defecto */
  selectedRover: string = 'Curiosity';

  constructor(
    private nasaService: NasaService,
    private router: Router
  ) { 
    /* Registro de iconos utilizados en la vista */
    addIcons({ starOutline, star });
  }

  /* Método del ciclo de vida que se ejecuta al cargar la pantalla */
  ngOnInit() {
    this.loadRoverPhotos();
  }

  /* 
    Consume el servicio de la NASA para obtener imágenes
    del rover seleccionado
  */
  loadRoverPhotos() {

    /* Construcción de la búsqueda */
    const query = `Mars ${this.selectedRover} Rover`;
    const year = '2015';

    /* Llamada al servicio */
    this.nasaService.getMarsPhotos(query, year).subscribe({
      next: (res) => {

        /* 
          Normalización de los datos recibidos.
          Se crea una estructura limpia y consistente
          para usarla directamente en el HTML.
        */
        this.photos = res.collection.items.map((item: any) => {
          return {
            img_src: (item.links && item.links.length > 0)
              ? item.links[0].href
              : 'assets/no-image.jpg',

            rover: item.data[0].title,
            camera: item.data[0].secondary_creator || 'NASA Archive',
            description: item.data[0].description,
            date: item.data[0].date_created
          };
        });
      },

      /* Manejo básico de errores */
      error: (err) => console.error(err)
    });
  }

  /* 
    Guarda la foto seleccionada en el servicio
    y navega a la pantalla de detalle
  */
  goToDetail(photo: any) {
    this.nasaService.setSelectedPhoto(photo);
    this.router.navigate(['/mars-detail']);
  }
}
