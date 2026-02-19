import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-user-interaction',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-interaction.html',
  styleUrls: ['./user-interaction.css']
})
export class UserInteractionComponent {
  // Event Binding Properties
  clickMessage: string = 'Click the button to see magic happen!';
  clickCount: number = 0;
  inputText: string = '';
  hoverMessage: string = '🖱️ Hover over this box';
  isHovered: boolean = false;
  mousePosition: string = 'Move mouse in the box';
  keyPressed: string = 'Press any key in the input below';
  formData: string = '';
  toggleStatus: boolean = false;
  selectedOption: string = '';

  // Console logging helper
  console = console;

  // Click Events
  onButtonClick(): void {
    this.clickCount++;
    this.clickMessage = `🎯 Button clicked ${this.clickCount} time${this.clickCount === 1 ? '' : 's'}!`;
    console.log('Button clicked! Count:', this.clickCount);
  }

  onDoubleClick(): void {
    alert('🎉 Double-click event triggered!');
    console.log('Double-click event fired');
  }

  onRightClick(event: MouseEvent): void {
    event.preventDefault();
    this.clickMessage = '⚠️ Right-click detected!';
    console.log('Right-click event');
  }

  // Mouse Events
  onMouseEnter(): void {
    this.hoverMessage = '✨ Mouse is inside the box!';
    this.isHovered = true;
    console.log('Mouse entered');
  }

  onMouseLeave(): void {
    this.hoverMessage = '🖱️ Hover over this box';
    this.isHovered = false;
    console.log('Mouse left');
  }

  onMouseMove(event: MouseEvent): void {
    const x = event.clientX;
    const y = event.clientY;
    this.mousePosition = `📍 Mouse at: X=${x}, Y=${y}`;
  }

  // Input Events
  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.inputText = target.value;
    console.log('Input changed:', target.value);
  }

  onInputFocus(): void {
    console.log('Input focused');
  }

  onInputBlur(): void {
    console.log('Input blurred');
  }

  // Keyboard Events
  onKeyUp(event: KeyboardEvent): void {
    this.keyPressed = `🔑 Key pressed: "${event.key}" (Code: ${event.code})`;
    console.log('Key up:', event.key);
  }

  onKeyDown(event: KeyboardEvent): void {
    console.log('Key down:', event.key);
  }

  // NEW: Method for Enter key to replace alert()
  onEnterKey(): void {
    alert('Enter key pressed!');
    console.log('Enter key pressed');
  }

  // Form Events
  onFormSubmit(event: Event): void {
    event.preventDefault();
    this.formData = this.inputText;
    alert(`✅ Form submitted! Data: ${this.formData}`);
    console.log('Form submitted with data:', this.formData);
  }

  onFormReset(): void {
    this.inputText = '';
    this.formData = '';
    console.log('Form reset');
  }

  // Change Events
  onToggleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.toggleStatus = target.checked;
    console.log('Toggle changed:', this.toggleStatus);
  }

  onSelectChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedOption = target.value;
    console.log('Option selected:', this.selectedOption);
  }

  // Reset function
  resetAll(): void {
    this.clickCount = 0;
    this.clickMessage = 'Click the button to see magic happen!';
    this.inputText = '';
    this.formData = '';
    this.toggleStatus = false;
    this.selectedOption = '';
    console.log('All values reset');
  }
}