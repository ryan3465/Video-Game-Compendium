import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent,
     IonLabel,IonChip,IonIcon,
    IonButton,IonFooter,IonButtons,IonBackButton,} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../data-service';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { StorageService } from '../storage';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { ToastController } from '@ionic/angular';

Haptics.impact({ style: ImpactStyle.Medium });
@Component({
  selector: 'app-game-details',
  templateUrl: './game-details.page.html',
  styleUrls: ['./game-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,
     IonLabel,IonIcon,IonButton,IonFooter,IonButtons,
    RouterModule,IonBackButton,IonIcon,IonChip]
})
export class GameDetailsPage implements OnInit {
  game:any = null;
  gameId: string | null = null;

  constructor(private route: ActivatedRoute, private dataService:DataService, private router: Router,
     private storageService: StorageService,  private toastController: ToastController) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
    this.gameId = params.get('id');
    if (this.gameId) {
        this.loadGameDetails();
      }
});
  }

isLoading = true;

loadGameDetails() {
  this.dataService.getGameById(this.gameId).subscribe(data => {
    this.game = data;
    this.isLoading = false;
  });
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

async addToFavourites() {
  await Haptics.impact({ style: ImpactStyle.Medium }); 
  this.storageService.addFavourite(this.game);
  this.showToast('Added to favourites ❤️');
}


GotoScreenshots() {
  this.router.navigate(['/screenshots', this.game.id]);
}
}
