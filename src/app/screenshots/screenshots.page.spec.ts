import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScreenshotsPage } from './screenshots.page';

describe('ScreenshotsPage', () => {
  let component: ScreenshotsPage;
  let fixture: ComponentFixture<ScreenshotsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ScreenshotsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
