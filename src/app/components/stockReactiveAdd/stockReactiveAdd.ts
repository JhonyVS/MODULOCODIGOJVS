import { ChangeDetectionStrategy, Component, output, signal, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'stock-reactive-add',
  imports: [ReactiveFormsModule],
  templateUrl: './stockReactiveAdd.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockReactiveAdd {
  stockAddTitle = signal<string>("Agregar stock (Reactivo)");

  private fb = inject(FormBuilder);

  OnNewStock = output<Stock>();

  stockForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    cuantity: [0, [Validators.required, Validators.min(0)]]
  });

  addStock(){
    if (this.stockForm.invalid) {
      this.stockForm.markAllAsTouched();
      return;
    }

    const newStock: Stock = {
      id: Math.floor(Math.random() * 100000),
      name: this.stockForm.value.name,
      cuantity: this.stockForm.value.cuantity
    }

    this.OnNewStock.emit(newStock);
    this.resetForm();
  }

  resetForm(){
    this.stockForm.reset({
      name: '',
      cuantity: 0
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.stockForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  getFieldError(field: string): string {
    const control = this.stockForm.get(field);
    if (!control) return '';

    if (control.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (control.hasError('minLength')) {
      return 'Debe tener al menos 3 caracteres';
    }
    if (control.hasError('min')) {
      return 'La cantidad debe ser mayor o igual a 0';
    }
    return '';
  }
}
