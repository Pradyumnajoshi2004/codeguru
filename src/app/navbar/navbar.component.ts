import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { BehaviorSubject, Subject } from 'rxjs';
import { LoaderComponent } from "../loader/loader.component";

@Component({
  selector: 'app-navbar',
  imports: [NgIf, LoaderComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  isAuth: boolean = false
  token: any;
  show:any;
  constructor(public router: Router, public auth: AuthService) { }

  checkloader(){
    this.auth.loader$.subscribe((res:any)=>{
      this.show = res
    })
  }

  handleLogout() {
    this.auth.logout()
  }
  ngOnInit(): void {
  this.auth.loader.next(true)
  this.auth.isLogin()
  this.checkloader()
  this.auth.isLoggedIn$.subscribe((res:any)=>{
    this.isAuth = res;
    this.auth.loader.next(false)
 },(err:any)=>{
  alert("something went worng")
  this.auth.loader.next(false)
 })
 
  }
}
