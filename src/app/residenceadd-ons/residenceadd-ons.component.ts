import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ResidenceService } from '../services/residence.service';
import { Residence } from '../models/residences';

@Component({
  selector: 'app-residenceadd-ons',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './residenceadd-ons.component.html',
  styleUrl: './residenceadd-ons.component.css'
})
export class ResidenceaddOnsComponent {
  form: any; // will be initialized in constructor
  submitting = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private residenceService: ResidenceService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      image: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    const value = this.form.value as Residence;
    this.residenceService.addResidence(value).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/residences']);
      },
      error: (err: any) => {
        this.error = 'Erreur lors de l’ajout.';
        console.error(err);
        this.submitting = false;
      }
    });
  }
}
