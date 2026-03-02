import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ResidenceService } from '../services/residence.service';
import { Residence } from '../models/residences';

@Component({
  selector: 'app-residencedetail-ons',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './residencedetail-ons.component.html',
  styleUrl: './residencedetail-ons.component.css'
})
export class ResidencedetailOnsComponent implements OnInit {
  residence: Residence | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private residenceService: ResidenceService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loading = true;
        this.residenceService.getResidence(id).subscribe({
          next: (data) => {
            this.residence = data;
            this.loading = false;
          },
          error: (err: any) => {
            this.error = 'Erreur lors du chargement de la résidence.';
            this.loading = false;
          }
        });
      }
    });
  }
}
