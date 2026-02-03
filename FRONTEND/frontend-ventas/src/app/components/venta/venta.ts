import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { VentaService } from '../../services/venta.service';
import { ProductoService } from '../../services/producto.service';
import { VendedorService } from '../../services/vendedor.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-venta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './venta.html'
})
export class VentaComponent {

  ventas: any[] = [];
  productos: any[] = [];
  vendedores: any[] = [];
  form;
  editando = false;
  ventaId: number | null = null;

  constructor(
    private ventaService: VentaService,
    private productoService: ProductoService,
    private vendedorService: VendedorService,
    fb: FormBuilder
  ) {
    this.form = fb.group({
      producto_id: [''],
      vendedor_id: [''],
      cantidad: [''],
      total: ['']
    });

    this.cargar();
  }

  cargar() {
    this.ventaService.getAll().subscribe(d => this.ventas = d);
    this.productoService.getAll().subscribe(d => this.productos = d);
    this.vendedorService.getAll().subscribe(d => this.vendedores = d);
  }

  guardar() {
  if (this.editando && this.ventaId) {
    this.ventaService.editar(this.ventaId, this.form.value).subscribe(() => {
      this.resetForm();
      this.cargar();
    });
  } else {
    this.ventaService.create(this.form.value).subscribe(() => {
      this.resetForm();
      this.cargar();
    });
  }
}

  editar(v: any) {
  this.editando = true;
  this.ventaId = v.id;
  this.form.patchValue({
    producto_id: v.producto_id,
    vendedor_id: v.vendedor_id,
    cantidad: v.cantidad
  });   
}

  eliminar(id: number) {
    if (confirm('¿Eliminar venta?')) {
      this.ventaService.delete(id).subscribe(() => this.cargar());
    }
  }

  resetForm() {
  this.form.reset();
  this.editando = false;
  this.ventaId = null;
}
}
