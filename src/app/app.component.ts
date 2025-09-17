import { Component, OnInit } from '@angular/core';
import { WorkstationService } from './workstation.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'mfe-socket-v1';
  constructor(private wsService: WorkstationService) {}
  ngOnInit(): void {
    this.connectSocket();
  }
  connectSocket(): void {
    this.wsService.connectSocket();
  }
}
