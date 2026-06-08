import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';
import { NgIf } from '@angular/common';
import { LoaderComponent } from '../../loader/loader.component';

@Component({
  selector: 'app-login',
  imports: [FormsModule,NgIf , LoaderComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})


export class LoginComponent implements OnInit{

  show:boolean = false
  
  ngOnInit(): void {
      this.auth.loader$.subscribe((res:boolean)=>{
        this.show = res
      })
  }

  constructor(public router : Router , public auth : AuthService) {}



  loginObj={
    email:"",
    password:""
  }

  handleSubmit(){
      this.auth.loader.next(true)
      this.auth.login(this.loginObj).subscribe((res:any)=>{
      this.auth.loader.next(false)
        if(!res?.data?.token){
          this.auth.isLoggedIn.next(false)
          alert("something went wrong please try again after sometime")
        }else{
          localStorage.setItem("auth_token",res.data.token)
          localStorage.setItem("user",res.data.user.userExist._id)          
          this.auth.isLoggedIn.next(true)
          this.router.navigate(['/'])
        }
    },
    (errors:any)=>{alert("Something went wrong")
      this.auth.loader.next(false)
    })

  }
  
      ToRegister(){
          this.router.navigate(['register'])
      }

    
}
