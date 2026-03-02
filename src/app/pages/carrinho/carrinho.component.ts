import { Component, OnInit } from '@angular/core';
import { CarrinhoService } from '../../services/carrinho.service';
import { ItemCarrinho } from '../../models/produto.model';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html'
})
export class CarrinhoComponent implements OnInit {

  itens: ItemCarrinho[] = [];
  total: number = 0;

  constructor(private carrinhoService: CarrinhoService) { }

  ngOnInit(): void {
    // Inscreve-se para receber atualizações do carrinho
    this.carrinhoService.carrinho$.subscribe(dados => {
      this.itens = dados;
      this.total = this.carrinhoService.calcularTotalGeral();
    });
  }
}