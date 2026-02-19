import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from './home/home';
import { UserInteractionComponent } from './user-interaction/user-interaction';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Home, UserInteractionComponent],
  templateUrl: './component-soledad.html',
  styleUrls: ['./component-soledad.css']
})
export class AppComponent implements OnInit {
  title = 'Angular Binding Lab';
  studentName = 'Soledad';
  currentYear = new Date().getFullYear();

  ngOnInit() {
    console.log('✅ AppComponent initialized!');
    console.log('📋 HomeComponent imported:', Home);
    console.log('📋 UserInteractionComponent imported:', UserInteractionComponent);
  }
}