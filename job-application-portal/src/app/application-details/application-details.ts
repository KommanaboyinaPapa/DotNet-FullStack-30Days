import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ApplicationService } from '../services/application';
import { JobApplication } from '../models/application';

@Component({
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe],
  selector: 'app-application-details',
  styleUrl: './application-details.css',
  templateUrl: './application-details.html',
})
export class ApplicationDetails {
  application?: JobApplication;
  invalidId = false;

  constructor(route: ActivatedRoute, applicationService: ApplicationService) {
    const id = route.snapshot.paramMap.get('id');
    if (!id) {
      this.invalidId = true;
      return;
    }
    this.application = applicationService.getApplicationById(id);
    if (!this.application) this.invalidId = true;
  }
}
