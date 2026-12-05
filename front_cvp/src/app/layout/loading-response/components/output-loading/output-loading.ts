import { Component, input, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-output-loading',
  templateUrl: './output-loading.html',
})
export class OutputLoading implements OnInit {
  bgColor = input.required<string>();
  messageInput = input<string>();
  messageDefault = signal<string | undefined>("Aguarde um instante...");
  
  ngOnInit(): void {
    if (this.messageInput() != null && this.messageInput() != undefined)
      this.messageDefault.set(this.messageInput());
  }
}
