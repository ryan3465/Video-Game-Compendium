import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavouriteGamesPage } from './favourite-games.page';

describe('FavouriteGamesPage', () => {
  let component: FavouriteGamesPage;
  let fixture: ComponentFixture<FavouriteGamesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FavouriteGamesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
