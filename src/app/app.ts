import { Component, OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { Dashboard } from "./page/dashboard/dashboard";

@Component({
  selector: 'app-root',
  imports: [Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  
  ngOnInit(): void {
    initFlowbite();
  }
}
