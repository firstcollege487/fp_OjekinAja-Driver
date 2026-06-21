import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KontakMasukPage } from '../profile/kontak-masuk.page';

describe('KontakMasukPage', () => {
  let component: KontakMasukPage;
  let fixture: ComponentFixture<KontakMasukPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(KontakMasukPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
