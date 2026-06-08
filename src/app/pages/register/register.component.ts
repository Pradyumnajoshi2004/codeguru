import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { LoaderComponent } from '../../loader/loader.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule , LoaderComponent , NgIf],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})


export class RegisterComponent implements OnInit{

  registerObj={
    name:"",
    email:"",
    password:"",
    mobNo:null,
    isPlaced:""
  }



    show:boolean = false


    constructor(public router : Router , public auth : AuthService) {}

    ngOnInit(): void {
        this.auth.loader$.subscribe((res:any)=>{
            this.show = res
        })
    }

  handleSubmit(){
    this.auth.loader.next(true)
    this.auth.register(this.registerObj).subscribe((res:any)=>{
      if(res.errors){
        alert("Somthing Went Wrong...Please try Again")
      }else{

        console.log(this.registerObj , res);
        alert("The User Registered Successfully")
        this.router.navigate(['login'])
        this.auth.loader.next(false)
      }
    },(error:any)=>{
      alert(error.message)
      this.auth.loader.next(false)
    })
  }

    toLogin(){
      this.router.navigate(['login'])
    }
}
