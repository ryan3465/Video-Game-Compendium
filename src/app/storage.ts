import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private _storage: Storage | null = null;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    this._storage = await this.storage.create();
  }

  async getFavourites() {
    return (await this._storage?.get('favourites')) || [];
  }

  async addFavourite(game: any) {
    const favs = await this.getFavourites();

    const exists = favs.find((g: any) => g.id === game.id);
    if (!exists) {
      favs.push(game);
      await this._storage?.set('favourites', favs);
    }
  }

  async removeFavourite(id: number) {
    let favs = await this.getFavourites();
    favs = favs.filter((g: any) => g.id !== id);
    await this._storage?.set('favourites', favs);
  }
}
