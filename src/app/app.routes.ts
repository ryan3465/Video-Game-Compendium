import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'favourites',
    loadComponent: () =>
      import('./favourite-games/favourite-games.page').then(m => m.FavouriteGamesPage),
  },

{
  path: 'screenshots/:id',
  loadComponent: () =>
    import('./screenshots/screenshots.page').then(m => m.ScreenshotsPage),
},
      {
        path: 'game-details/:id',
        loadComponent: () => import('./game-details/game-details.page').then(m => m.GameDetailsPage)
      },
      {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
      }
    ]
  

