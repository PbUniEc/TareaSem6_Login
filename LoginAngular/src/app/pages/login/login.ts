import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  usuario: string = '';
  password: string = '';
  recordar: boolean = false;
  mensajeError: string = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {
    this.auth.validar().subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: () => {
        // no hacer nada
      }
    });
  }

  login() {

  this.mensajeError = '';

  this.auth.login({
    usuario: this.usuario,
    password: this.password
  }).subscribe({

    next: (resp: any) => {

      sessionStorage.setItem(
        "horaInicio",
        new Date().toLocaleString()
      );

      this.router.navigate(['/home']);
    },

    error: () => {
      this.mensajeError = "Usuario o contraseña incorrectos";
    }

  });

}
}