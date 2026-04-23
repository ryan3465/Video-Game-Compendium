import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton,IonFooter,IonButtons,
  IonCard,IonGrid,IonRow,IonCol,IonBackButton,IonIcon} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

import { RouterModule } from '@angular/router';
import { StorageService } from '../storage';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { ToastController } from '@ionic/angular';


@Component({
  selector: 'app-favourite-games',
  templateUrl: './favourite-games.page.html',
  styleUrls: ['./favourite-games.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,IonButton,IonFooter,IonButtons,
    RouterModule,IonCard,IonGrid,IonRow,IonCol,IonBackButton,IonIcon]
})
export class FavouriteGamesPage {

   favourites: any[] = [];

  constructor(private storageService: StorageService, private router: Router, private toastController: ToastController) {}

  async ionViewWillEnter() {
    this.loadFavourites();
  }

  async loadFavourites() {
    this.favourites = await this.storageService.getFavourites();
    console.log('Favourites:', this.favourites);
  }
async showToast(message: string) {
  const toast = await this.toastController.create({
    message: message,
    duration: 1500,
    position: 'bottom',
    color: 'dark'
  });

  await toast.present();
}
 async remove(id: number) {
  await Haptics.impact({ style: ImpactStyle.Medium });

  await this.storageService.removeFavourite(id);

  await this.showToast('Removed from favourites ❌'); 

  this.loadFavourites();
}

onRemoveClick(event: Event, id: number) {
  event.stopPropagation();   
  event.preventDefault();    

  this.remove(id);
}
}
