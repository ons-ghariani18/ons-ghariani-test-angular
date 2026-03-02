import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ResidenceService } from '../services/residence.service';
import { Residence } from '../models/residences';

@Component({
  selector: 'app-residencelist-ons',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './residencelist-ons.component.html',
  styleUrl: './residencelist-ons.component.css'
})
export class ResidencelistOnsComponent implements OnInit {
  residences: Residence[] = [];
  loading = false;
  error = '';
  errorDetails = '';
  apiUrl = '';

  constructor(private residenceService: ResidenceService) {}

  deleteResidence(id: number) {
    if (!confirm('Voulez-vous vraiment supprimer cette résidence ?')) {
      return;
    }
    this.residenceService.deleteResidence(id).subscribe({
      next: () => {
        // remove from list
        this.residences = this.residences.filter(r => r.id !== id);
      },
      error: (err) => {
        console.error(err);
        this.error = "Erreur lors de la suppression";
      }
    });
  }

  ngOnInit(): void {
    this.loading = true;
    this.apiUrl = this.residenceService.getResidencesUrl?.() ?? '';
    this.residenceService.getResidences().subscribe({
      next: (data) => {
        this.residences = data;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Erreur lors du chargement des résidences.';
        // show detailed info to help debugging (CORS, network, status)
        try {
          const status = err.status ?? 'no-status';
          const message = err.message ?? JSON.stringify(err);
          const url = err.url ?? this.apiUrl;
          this.errorDetails = `status: ${status}\nurl: ${url}\nmessage: ${message}`;
        } catch (e) {
          this.errorDetails = JSON.stringify(err);
        }
        console.error('Residence fetch error:', err);
        this.loading = false;
      }
    });
  }
}
