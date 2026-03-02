import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResidencelistOnsComponent } from './residencelist-ons.component';

describe('ResidencelistOnsComponent', () => {
  let component: ResidencelistOnsComponent;
  let fixture: ComponentFixture<ResidencelistOnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResidencelistOnsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResidencelistOnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
