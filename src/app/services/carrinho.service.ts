import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ItemCarrinho, Produto } from '../models/produto.model';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  private itens: ItemCarrinho[] = [];
  
  // O BehaviorSubject começa com um array vazio e "notifica" os componentes
  private carrinhoSubject = new BehaviorSubject<ItemCarrinho[]>([]);
  
  // Observable que os componentes vão "escutar"
  carrinho$ = this.carrinhoSubject.asObservable();

  constructor() { }

  adicionar(produto: Produto) {
    // Verifica se o produto já está no carrinho
    const itemExistente = this.itens.find(i => i.id === produto.id);

    if (itemExistente) {
      itemExistente.quantidade++;
      // Recalcula o subtotal (precisamos limpar o "R$" para calcular)
      itemExistente.subtotal = itemExistente.quantidade * this.converterPreco(produto.preco);
    } else {
      // Adiciona um novo item
      const novoItem: ItemCarrinho = {
        ...produto,
        quantidade: 1,
        subtotal: this.converterPreco(produto.preco)
      };
      this.itens.push(novoItem);
    }

    // Avisa a todos os interessados que o carrinho mudou
    this.carrinhoSubject.next(this.itens);
  }

  // Auxiliar para transformar "R$ 109,95" em 109.95 (number)
  private converterPreco(precoString: string): number {
    return parseFloat(precoString.replace('R$', '').replace('.', '').replace(',', '.').trim());
  }

  limparCarrinho() {
    this.itens = [];
    this.carrinhoSubject.next(this.itens);
  }

  obterItens() {
    return this.itens;
  }

  calcularTotalGeral(): number {
    return this.itens.reduce((acc, item) => acc + item.subtotal, 0);
  }
}