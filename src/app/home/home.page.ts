import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar,IonCard,
  IonCardContent, IonGrid,IonRow,IonCol,IonIcon,IonFooter,IonButtons,IonBackButton} from '@ionic/angular/standalone';
import { DataService } from '../data-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { StorageService } from '../storage';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,CommonModule,IonSearchbar,IonBackButton,
    IonCard,IonCardContent,IonGrid, IonRow,IonCol,IonIcon,RouterModule,IonFooter,IonButtons],
   
})
export class HomePage {
  games:any[]=[];
  filteredItems: any[] = []; 
  constructor(private dataService:DataService, public router: Router, private storageService: StorageService){}
  

loadGames(){
   this.dataService.GetGameData().subscribe({
    next: (data: any) => {
      console.log('RAW RESPONSE:', data);
      console.log('TYPE:', typeof data);
      console.log('KEYS:', Object.keys(data || {}));
      this.games = data.results;
      this.filteredItems = this.games;
    },
    error: (err: any) => {
      console.error('FULL ERROR:', err);
    }
  });
}
  
 ngOnInit(): void {
  this.loadGames()
}


ionViewWillEnter() {
  this.loadGames();
}

goToFavourites() {
  this.router.navigate(['/favourite-games']);
}


filterItems(event: any) {
  const searchTerm = (event.target.value || '').toLowerCase();

  this.filteredItems = this.games.filter(item => 
    item.name.toLowerCase().includes(searchTerm)
  );
}
}
