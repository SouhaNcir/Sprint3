import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { User } from '../model/User.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';



@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent implements OnInit {
  public user = new User();
  confirmPassword?: string;
  myForm!: FormGroup;
  err! : any;
  loading : boolean = false;

  constructor(private formBuilder: FormBuilder,
              private authService : Auth,
              private router: Router,
              private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.myForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    });
  }

  onRegister() {
    this.loading=true;
    this.authService.registerUser(this.user).subscribe({
      next: (res) => {
        this.authService.setRegistredUser(this.user);
        //alert("veillez confirmer votre email");
        this.loading=false;
        this.toastr.success('veillez confirmer votre email', 'Confirmation');
        this.router.navigate(["/verifEmail"]);



      },
      error: (err: any) => {
        this.loading=false;
        this.loading = false;
        // Gestion générique des erreurs Spring Boot / autres messages
        if (err?.error?.errorCode === "USER_EMAIL_ALREADY_EXISTS") {
          this.err = "Email already used!";
        } else if (err?.error?.message) {
          this.err = err.error.message;
        } else if (typeof err?.error === 'string') {
          this.err = err.error;
        } else {
          this.err = "L'email est déjà existant ou une autre erreur est survenue !";
        }
      },
    });
  }
}

