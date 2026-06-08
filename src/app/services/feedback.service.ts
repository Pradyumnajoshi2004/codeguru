import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  constructor(public http : HttpClient , public router : Router) { }

  url:string = "https://codeguru-class-website.onrender.com/api/feedback/"

  getFeedback(){
    return this.http.get(this.url)
  }
  postFeedback(feedback:any){
    return this.http.post(this.url,feedback)
  }

  updateFeedback(feedback:any){
    return this.http.put(this.url,feedback)
  }


  deleteFeedback(id:any){
    return this.http.delete(id)
  }
}
