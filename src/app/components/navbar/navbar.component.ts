import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  navbarItems: string[] = ['Products', 'About', 'Contact']
}
