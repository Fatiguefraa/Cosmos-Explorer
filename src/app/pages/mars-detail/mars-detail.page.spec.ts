import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarsDetailPage } from './mars-detail.page';

describe('MarsDetailPage', () => {
  let component: MarsDetailPage;
  let fixture: ComponentFixture<MarsDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MarsDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
