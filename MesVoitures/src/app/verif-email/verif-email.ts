import { Component, OnInit } from '@angular/core';
import { User } from '../model/User.model';
import { Auth } from '../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-verif-email',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './verif-email.html',
  styleUrl: './verif-email.css',
})
export class VerifEmail implements OnInit {
  code: string = '';
  user: User = new User();
  err = '';

  constructor(
    private route: ActivatedRoute,
    private authService: Auth,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.user = this.authService.regitredUser;
  }
  onValidateEmail() {
    this.authService.validateEmail(this.code).subscribe({
      next: (res) => {
        alert('Login successful');
        this.authService.login(this.user).subscribe({
          next: (data) => {
            let jwToken = data.headers.get('Authorization')!;
            this.authService.saveToken(jwToken);
            this.router.navigate(['/']);
          },
          error: (err: any) => {
            console.log(err);
          },
        });
      },
      error: (err: any) => {
        if (err.status === 400 || err.status === 404 || err.status === 500) {
          this.err = "Token Invalide";
        } else if (err.error && err.error.errorCode === 'INVALID_TOKEN') {
          this.err = "Token Invalide";
        } else {
          this.err = "Token Invalide"; // Fallback pour forcer l'affichage
        }
        console.log("Détails de l'erreur :", err);
      },
    });
  }


}
