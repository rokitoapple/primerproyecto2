import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { NavComponent } from './compartidos/nav/nav.component';
import { CommonModule } from '@angular/common';
import { FooterComponent } from "./compartidos/footer/footer.component";

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [CommonModule, RouterModule, NavComponent, RouterOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proyecto-2';
}