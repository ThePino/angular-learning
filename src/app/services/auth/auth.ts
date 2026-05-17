import { Injectable, signal } from '@angular/core';
import { User } from '../../models/app.models';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  currentUser = signal<User | null>(null);

  constructor() { }

  register(username: string) {
    // Creiamo un finto utente con un ID casuale
    const newUser: User = {
      id: Math.random().toString(36).substring(2, 9), 
      username: username
    };
    
    // Aggiorniamo la "scatola" (il signal) con il nuovo utente
    this.currentUser.set(newUser);
  }

  getCurrentUser() {
    return this.currentUser();
  }

  logout() {
    // Svuotiamo la scatola
    this.currentUser.set(null); 
  }
}
