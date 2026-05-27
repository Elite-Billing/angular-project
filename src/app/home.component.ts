import { Component } from '@angular/core';

import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div style="text-align:center; margin-top: 40px;">
      <h2>Welcome Home!</h2>
      <p>This is the home component. Use the navigation to explore the app.</p>
      <a routerLink="/dashboard" style="font-size: 1.2em; color: #1976d2; text-decoration: underline;">Go to Dashboard</a>
    </div>
  `,
})
export class HomeComponent {}
