import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';


interface RispostaServer {
  unix_timestamp: number;
}

@Component({
  selector: 'app-external-api',
  imports: [],
  templateUrl: './external-api.html',
  styleUrl: './external-api.css',
  standalone: true,
})
export class ExternalApi {

  private http = inject(HttpClient);
  
  // 2. Creiamo un Signal per memorizzare la stringa dell'orario che arriverà dal server
  orarioAttuale = signal<string | null>(null);

  ottieniOrario() {
    // 3. Eseguiamo la richiesta GET. <any> diceva TypeScript che accettiamo qualsiasi tipo di oggetto in risposta
    this.http.get<RispostaServer>('/orario.json')
      .subscribe({
        // 4. .subscribe() si mette in "ascolto" del server. Quando i dati arrivano, scatta 'next'
        next: (risposta) => {
          // Formattiamo la stringa complessa ricevuta dal server in un orario italiano pulito (HH:MM:SS)
          const oraFormattata = new Date(risposta.unix_timestamp * 1000).toLocaleTimeString('it-IT');
          
          // 5. Salviamo il dato nel Signal per aggiornare l'HTML istantaneamente
          this.orarioAttuale.set(oraFormattata);
        },
        // Se il server è offline o non c'è internet, scatta 'error'
        error: (errore) => {
          console.error('Errore durante la chiamata HTTP:', errore);
          this.orarioAttuale.set('Errore di connessione.');
        }
      });
  }

}
