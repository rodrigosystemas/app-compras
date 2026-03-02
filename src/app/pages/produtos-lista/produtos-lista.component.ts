import { Component, OnInit } from '@angular/core';
import { ProdutoService } from '../../services/produto.service';
import { Produto } from '../../models/produto.model';
import { CarrinhoService } from '../../services/carrinho.service';

@Component({
  selector: 'app-produtos-lista',
  templateUrl: './produtos-lista.component.html',
  styleUrls: ['./produtos-lista.component.css']
})
export class ProdutosListaComponent implements OnInit {

  produtos: Produto[] = [];

  constructor(
    private produtoService: ProdutoService,
    private carrinhoService: CarrinhoService
  ) { }

  ngOnInit(): void {
    this.produtoService.listarTodos().subscribe(
      dados => this.produtos = dados,
      erro => console.error('Erro ao buscar produtos', erro)
    );
  }

  adicionarAoCarrinho(produto: Produto) {
    this.carrinhoService.adicionar(produto);
    alert(`${produto.nome} adicionado ao carrinho!`);
  }
}