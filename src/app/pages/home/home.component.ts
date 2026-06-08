import { Component , CUSTOM_ELEMENTS_SCHEMA, OnInit, Query } from '@angular/core';
import { CodeguruService } from '../../services/codeguru.service';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
// import { SwiperModule } from 'swiper/angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor,FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
})
export class HomeComponent implements OnInit{

  constructor (public codeguru : CodeguruService , public router : Router) {}

  

  data:any = []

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

  value:string = ''

  ngOnInit(): void {
      this.codeguru.getData().subscribe((res:any)=>{
          this.data = res.data
      })
  }


  handleSubmit(){
      
  }

  toSearch(){
    if (this.value.trim()) {
      this.router.navigate(['search'] , {queryParams : {q : this.value}})
    }
  }

}
