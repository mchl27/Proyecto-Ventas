import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { VendedorService } from '../../services/vendedor.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-vendedor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './vendedor.html'
})
export class VendedorComponent {

  vendedores: any[] = [];
  form;
  editando = false;
  id: number | null = null;

  constructor(private service: VendedorService, fb: FormBuilder) {
    this.form = fb.group({
      nombre: [''],
      email: [''],
      telefono: ['']
    });

    this.cargar();
  }

  cargar() {
    this.service.getAll().subscribe(d => this.vendedores = d);
  }

  guardar() {
    const req = this.editando
      ? this.service.update(this.id!, this.form.value)
      : this.service.create(this.form.value);

    req.subscribe(() => {
      this.reset();
      this.cargar();
    });
  }

  editar(v: any) {
    this.editando = true;
    this.id = v.id;
    this.form.patchValue(v);
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar vendedor?')) {
      this.service.delete(id).subscribe(() => this.cargar());
    }
  }

  reset() {
    this.form.reset();
    this.editando = false;
    this.id = null;
  }
}
