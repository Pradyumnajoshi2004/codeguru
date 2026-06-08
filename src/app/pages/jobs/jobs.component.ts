import { Component, OnInit } from '@angular/core';
import { CodeguruService } from '../../services/codeguru.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'
import { AuthService } from '../../services/auth.service';
import { LoaderComponent } from "../../loader/loader.component";
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-jobs',
   imports: [
    CommonModule, 
    FormsModule,   
    LoaderComponent,
  ],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.css',
})

export class JobsComponent implements OnInit{
    jobObj = {
      companyName:"",
      role:"",
      companyEmail:"",
      companyAddress:"",
      city:"",
      websiteLink:"",
      description:"",
      photo:"",
      date:"",
      companyNumber:null
  }

  show:any;

  term:string = '';

  data ?:any = []

  constructor (public codeguru : CodeguruService , public router : Router , public auth : AuthService) {}

  loader(){
    this.auth.loader$.subscribe((res:any)=>{
        this.show = res
    })
  }



  ngOnInit(): void {
      this.getData()
      this.loader()
  }

  getData(){
    this.auth.loader.next(true)
    console.log(this.auth.loader);
    this.codeguru.getData().subscribe((res:any)=>{
        this.data = res.data
        this.data = this.data.reverse()
        this.auth.loader.next(false)
    },(err:any)=>{
      alert("something went wrong")
      this.auth.loader.next(false)
    })
  }
}
