import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isLoggedIn = new BehaviorSubject<boolean>(false)
  isLoggedIn$ = this.isLoggedIn.asObservable()

  loader = new BehaviorSubject(false)
  loader$ = this.loader.asObservable()

  url:string="https://codeguru-class-website.onrender.com/api/user/"

  constructor(public http : HttpClient , public router : Router) { }

  register(user:any){
    return this.http.post(this.url,user)
  }

  login(user:any){
    return this.http.post(this.url+"login",user)
  }

  logout(){
    localStorage.clear()
    this.isLoggedIn.next(false)
    alert("The User Logged Out Successfully")
    this.router.navigate(['/'])
  }

  isLogin(){
    const token = localStorage.getItem("auth_token")
    if(token){
      this.isLoggedIn.next(true)
      return true
    }else{
      this.isLoggedIn.next(false)
      return false
    }
  }
}
