import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResidencedetailOnsComponent } from './residencedetail-ons.component';

describe('ResidencedetailOnsComponent', () => {
  let component: ResidencedetailOnsComponent;
  let fixture: ComponentFixture<ResidencedetailOnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResidencedetailOnsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResidencedetailOnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
