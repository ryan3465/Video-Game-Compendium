import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar,IonFooter,IonButtons,IonIcon } from '@ionic/angular/standalone';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DataService } from '../data-service';
import { IonBackButton } from '@ionic/angular/standalone';
@Component({
  selector: 'app-screenshots',
  templateUrl: './screenshots.page.html',
  styleUrls: ['./screenshots.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,IonFooter,IonButtons,RouterModule,IonBackButton,IonIcon]
})
export class ScreenshotsPage implements OnInit {

 game:any = null;
  gameId: string | null = null;
  screenshots: any[] = [];

  constructor(private route: ActivatedRoute, private dataService:DataService, private router: Router) {}

  ngOnInit() {
  console.log('Screenshots page loaded');

  this.route.paramMap.subscribe(params => {
    this.gameId = params.get('id');
    console.log('Game ID:', this.gameId); 

    if (this.gameId) {
      this.loadGameDetails();
    }
  });
}

isLoading = true;

loadGameDetails() {
  if (!this.gameId) return;

  this.dataService.getGameByScreen(this.gameId).subscribe((data: any) => {
    console.log('Screenshot API response:', data);

    this.screenshots = data.results;

    console.log('Screenshots array:', this.screenshots);

    this.isLoading = false;
  });
}

}
