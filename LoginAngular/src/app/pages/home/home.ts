import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  usuario: string = '';

  fechaActual: string = new Date().toLocaleString();

  constructor(
    private auth: Auth,
    private router: Router
  ) {

    this.auth.validar().subscribe({

  next: (resp: any) => {
    this.usuario = resp.usuario;
  },

  error: () => {
    this.router.navigate(['/login']);
  }

});

  }

  cerrarSesion() {

  this.auth.logout().subscribe(() => {

    sessionStorage.removeItem("horaInicio");

    this.router.navigate(['/login']);
  });

}

}