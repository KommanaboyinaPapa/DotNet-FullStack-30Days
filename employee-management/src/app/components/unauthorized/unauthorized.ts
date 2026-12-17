import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-unauthorized',
  imports: [RouterLink],
  styleUrl: './unauthorized.css',
  templateUrl: './unauthorized.html'
})
export class Unauthorized {
  constructor(public auth: AuthService) {}
}
