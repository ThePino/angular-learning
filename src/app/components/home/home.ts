import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth as AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true,
})
export class Home {

  authService = inject(AuthService);
  usernameInput: string = '';

  onRegister() {
    if (this.usernameInput.trim() !== '') {
      // Chiamiamo il metodo register del servizio
      this.authService.register(this.usernameInput);
      // Svuotiamo l'input dopo la registrazione
      this.usernameInput = ''; 
    }
  }

  onLogout() {
    this.authService.logout();
  }
}
