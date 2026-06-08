import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CodeguruService {

  constructor(public http : HttpClient) { }

  url:string ="https://codeguru-class-website.onrender.com/api/jobs"

  getData(){
    return this.http.get(this.url)
  }
  postData(job:any){
    return this.http.post(this.url,job)
  }

  updateData(job:any){
    return this.http.put(this.url,job)    
  }

  deleteData(id:any){
    return this.http.delete(this.url+id)
  }
}
