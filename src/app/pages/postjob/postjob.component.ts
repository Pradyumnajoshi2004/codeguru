import { Component, OnInit } from '@angular/core';
import { CodeguruService } from '../../services/codeguru.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { NgIf } from '@angular/common';
import { LoaderComponent } from '../../loader/loader.component';
import { BehaviorSubject } from 'rxjs';


@Component({
  selector: 'app-postjob',
  standalone: true,
  imports: [FormsModule , NgIf , LoaderComponent],
  templateUrl: './postjob.component.html',
  styleUrl: './postjob.component.css'
})
export class PostjobComponent implements OnInit{

  jobPost={
    role:"",
    companyName:"",
    companyAddress:"",
    companyEmail:"",
    city:"",
    photo:"",
    websiteLink:"",
    description:"",
    companyNumber:"",
    jobType:"",
    userName:null
  }

  show:boolean = false
  value:boolean = false
  showBtn = new BehaviorSubject(false)
  showBtn$ = this.showBtn.asObservable()

  ngOnInit(): void {
      this.loader()
      this.btn()
  }

  btn(){
    this.showBtn$.subscribe((res)=>{
      this.value = res
    })
  }

  clear(){
    this.jobPost ={
      role:"",
      companyName:"",
      companyAddress:"",
      companyEmail:"",
      city:"",
      photo:"",
      websiteLink:"",
      description:"",
      companyNumber:"",
      jobType:"",
      userName:null
    }
  }

  loader(){
    this.auth.loader$.subscribe((res:any)=>{
        this.show = res
      })
  }

  user_id:any
  data ?: any ;

  constructor (public codeguru : CodeguruService , public router : Router , public http : HttpClient , public auth : AuthService) {}


  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'jobposting'); // replace with your preset

    this.http.post('https://api.cloudinary.com/v1_1/dwd8hhdc6/image/upload', formData)
      .subscribe((res: any) => {
        console.log('Image URL:', res.secure_url);
        this.jobPost.photo = res.secure_url
        this.showBtn.next(true)
        alert("Image Uploaded Successfully")
        console.log("show button",this.showBtn);
        
      }, error => {
        console.error('Upload error:', error);
        this.showBtn.next(false)
      });
  }
handleSubmit(){
      this.user_id = localStorage.getItem("user")
      this.jobPost.userName = this.user_id
      this.auth.loader.next(true)
      this.codeguru.postData(this.jobPost).subscribe((res:any)=>{
        alert("The Job Posting Added Successfully")
          this.router.navigate(['jobs'])
            this.auth.loader.next(false)
      },(err:any)=>{alert(err.message)
        this.auth.loader.next(false)
        this.showBtn.next(false)
      })
  }
}
