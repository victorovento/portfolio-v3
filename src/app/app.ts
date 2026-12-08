import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { personal } from './config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  readonly name = personal.name;
  readonly email = personal.email;
  readonly year = new Date().getFullYear();

  readonly nav = [
    { path: '/', label: 'Home' },
    { path: '/experience', label: 'Experience' },
    { path: '/projects', label: 'Projects' },
    { path: '/skills', label: 'Skills' },
    { path: '/travel', label: 'Travel' },
    { path: '/links', label: 'Links' },
    { path: '/contact', label: 'Contact' },
  ];
}
