import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pipe',
  templateUrl: './pipe.component.html',
  styleUrls: ['./pipe.component.scss']
})
export class PipeComponent implements OnInit {
  info : string = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat odio veniam fugiat, nesciunt rem repudiandae reiciendis, laudantium debitis porro adipisci natus omnis deleniti eveniet incidunt similique accusantium dolor, at animi!'
  constructor() { }
  
  ngOnInit(): void {
  }

}
