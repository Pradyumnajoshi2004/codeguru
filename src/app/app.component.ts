import { Component, OnInit } from '@angular/core';
import { RouterOutlet , RouterLink, Router } from '@angular/router';
import { HomeComponent } from "./pages/home/home.component";
import { AuthService } from './services/auth.service';
import { NgIf } from '@angular/common';
import { NavbarComponent } from "./navbar/navbar.component";
import { LoaderComponent } from './loader/loader.component';
import { FooterComponent } from "./footer/footer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'codeguru';
}
