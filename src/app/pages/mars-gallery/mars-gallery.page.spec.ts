import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarsGalleryPage } from './mars-gallery.page';

describe('MarsGalleryPage', () => {
  let component: MarsGalleryPage;
  let fixture: ComponentFixture<MarsGalleryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MarsGalleryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
