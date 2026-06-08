import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CodeguruService } from '../../services/codeguru.service';
import { NgFor, NgIf } from '@angular/common';
import { LoaderComponent } from "../../loader/loader.component";
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-search',
  imports: [NgFor, NgIf, LoaderComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {

  constructor(public router: ActivatedRoute, public codeguru: CodeguruService , public auth : AuthService) { }

  show:any;
  text: string = ''
  data: any = []
  data1: any = []

  ngOnInit(): void {
    this.getText()
    this.AllData()
    this.checkLoader()
  }


  checkLoader(){
    this.auth.loader$.subscribe((res:any)=>{
        this.show = res
    })
  }

  AllData() {
    this.auth.loader.next(true)
    this.codeguru.getData().subscribe((res: any) => {
      this.data = res.data 
      
      this.data1 = this.data.filter((el: any) =>
        el.role.toLowerCase() == this.text.toLowerCase()
      );
      console.log(this.data1);
      
      this.auth.loader.next(false)
    },(err:any)=>{
        alert("something went wrong")
        this.auth.loader.next(false)
    })
  }

  getText() {
    this.router.queryParams.subscribe((params: any) => {
      this.text = params['q'];
      console.log("Search query:", this.text);
    });
  }
}
