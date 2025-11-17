import { Component } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-navbar',
  imports: [MatIconModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  email: string ='prasadvijay1106@gmail.com'
  phone: string ='+916380542132'
  linkedin: string ='https://www.linkedin.com/in/prasad-r-84aa7434a/'
}
