import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Musicdata } from '../../services/musicdata';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  fb = inject(FormBuilder);
  auth = inject(Musicdata);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });


  login() {

    if (!this.form.valid) return;

    this.auth.signIn(this.form.getRawValue()).subscribe(() => {
      alert('loged in');
    });
  }
  
}
