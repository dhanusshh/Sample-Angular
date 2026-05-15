import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AViewProductsComponent } from './view-products.component';

describe('AViewProductsComponent', () => {
  let component: AViewProductsComponent;
  let fixture: ComponentFixture<AViewProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AViewProductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AViewProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
