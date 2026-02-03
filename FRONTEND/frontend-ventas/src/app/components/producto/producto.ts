import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './producto.html'
})
export class ProductoComponent {

  productos: any[] = [];
  form: FormGroup;
  editando = false;
  productoId: number | null = null;

  constructor(
    private productoService: ProductoService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      nombre: [''],
      precio: [''],
      stock: ['']
    });

    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.getAll().subscribe(data => {
      this.productos = data;
    });
  }

  guardar() {
    if (this.editando && this.productoId) {
      this.productoService.update(this.productoId, this.form.value)
        .subscribe(() => {
          this.resetForm();
          this.cargarProductos();
        });
    } else {
      this.productoService.create(this.form.value)
        .subscribe(() => {
          this.resetForm();
          this.cargarProductos();
        });
    }
  }

  editar(p: any) {
    this.editando = true;
    this.productoId = p.id;
    this.form.patchValue(p);
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar producto?')) {
      this.productoService.delete(id)
        .subscribe(() => this.cargarProductos());
    }
  }

  resetForm() {
    this.form.reset();
    this.editando = false;
    this.productoId = null;
  }
}
