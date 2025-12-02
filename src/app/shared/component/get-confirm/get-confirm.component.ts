import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {
  @Input() show : boolean = false
  @Output() emitShow : EventEmitter<boolean> = new EventEmitter<boolean>()
  @Output() emitRemove : EventEmitter<boolean> = new EventEmitter<boolean>()
  constructor() { }

  ngOnInit(): void {
  }
  onModal(flag : boolean){
    this.show = false
    this.emitShow.emit(false)
    this.emitRemove.emit(flag)
  }
}
