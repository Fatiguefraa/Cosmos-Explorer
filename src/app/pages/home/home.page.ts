import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { add, rocketOutline, starOutline, heartOutline, sparkles } from 'ionicons/icons';
import { NasaService } from 'src/app/services/nasa.service';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent,
  IonSpinner, IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,

  imports: [IonIcon, IonButton, 
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonCardContent, 
    CommonModule, 
    FormsModule,
    RouterModule
  ]
})
export class HomePage implements OnInit {
  apod: any ={
    url: '',
    date: '',
    title: '',
    explanation: ''
  } //Almacena la respuesta de la API de NASA

  constructor( private nasaService: NasaService) {
    addIcons({sparkles,rocketOutline,starOutline,heartOutline,add});
   }

  ngOnInit() {
    this.nasaService.getApod().subscribe({
      next: (res) => {
        this.apod = res; // Aquí se sobreescriben los datos vacíos con los reales
      },
      error: (err) => {
        console.error('Error fetching APOD:', err); // Manejo de errores
      }
    });
}
}