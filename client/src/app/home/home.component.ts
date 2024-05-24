import { Component, OnInit } from '@angular/core';
import { RegisterComponent } from '../register/register.component';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.less'],
  imports: [RegisterComponent]
})
export class HomeComponent {
  registerMode: Boolean = false;

  constructor() { }

  registerToggle(): void {
    this.registerMode = !this.registerMode;
  }

  cancelRegisterMode(event: Boolean) {
    this.registerMode = event;
  }
}
