import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/json';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-json-api',
  templateUrl: './json-api.component.html',
  styleUrls: ['./json-api.component.scss']
})
export class JsonApiComponent implements OnInit {
  postArr : Array<Ipost> = []
  Post_Url :string = 'https://jsonplaceholder.typicode.com/posts'
  constructor(private _httpclient : HttpClient) { }

  ngOnInit(): void {
    this._httpclient.get<Ipost[]>(this.Post_Url)
      .subscribe(res =>{
        this.postArr = res
      })
  }

}
