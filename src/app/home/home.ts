import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
 
  appTitle: string = 'Welcome to Angular 20';
  userImageUrl: string = 'https://via.placeholder.com/100'; 
  isHighlighted: boolean = true;
  currentDate: Date = new Date();
  userName: string = 'John Doe';
  userStatus: string = 'Active';
  backgroundColor: string = 'lightblue';
  buttonDisabled: boolean = false;
  colSpanValue: number = 2;
}