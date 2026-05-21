import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  studentForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.studentForm = this.fb.group({
      nombreCompleto: ['', [Validators.required]],
      correoInstitucional: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@universidad\\.edu\\.ec$')
      ]],
      carrera: ['', [Validators.required]],
      semestre: ['', [
        Validators.required,
        Validators.min(1),
        Validators.max(10),
        Validators.pattern('^[0-9]+$')
      ]]
    });
  }

  onSubmit() {
    if (this.studentForm.valid) {
      console.log('ok');
      console.log('Información del Estudiante Registrada:', this.studentForm.value);
    } else {
      console.log('Formulario inválido');
    }
  }
}
