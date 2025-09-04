import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'
})
export class CalculatorComponent {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: number | null = null;

  calcular() {
    if (this.numero1 !== null && this.numero2 !== null) {
      this.resultado = this.numero1 + this.numero2;
    } else {
      this.resultado = null;
    }
  }

  limpiar() {
    this.numero1 = null;
    this.numero2 = null;
    this.resultado = null;
  }
}
