import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { FeedbackService } from '../../services/feedback.service';
import { LoaderComponent } from "../../loader/loader.component";
import { AuthService } from '../../services/auth.service';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feedback',
  imports: [LoaderComponent , NgIf , FormsModule ],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent {

  show:any;

    feedbackObj={
      name:"",
      rating:"",
      email:"",
      message:"",
      phoneNo:null
    }

    constructor (public feedback : FeedbackService , public auth : AuthService , public router : Router )  {}


    loader(){
      this.auth.loader$.subscribe((res)=>{
          this.show = res
      })
    }


    handleSubmit(){
      this.auth.loader.next(true)
      this.feedback.postFeedback(this.feedbackObj).subscribe(()=>{
        alert("The Data is Added Successfully")
        this.router.navigate([''])
      },(err:any)=>{console.log(err);
        this.auth.loader.next(false)
      })
      
    }
}
