import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResidenceaddOnsComponent } from './residenceadd-ons.component';

describe('ResidenceaddOnsComponent', () => {
  let component: ResidenceaddOnsComponent;
  let fixture: ComponentFixture<ResidenceaddOnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResidenceaddOnsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResidenceaddOnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
