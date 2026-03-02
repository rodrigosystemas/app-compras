import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from '../../services/carrinho.service';
import { PedidoService } from '../../services/pedido.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
 
export class CheckoutComponent implements OnInit { 

  formaPagamento: string = 'Cartão de Crédito';
  clienteId: number = 1;

  constructor(
    public carrinhoService: CarrinhoService, 
    private pedidoService: PedidoService,
    private router: Router
  ) { }

  ngOnInit(): void { }

  finalizarCompra() {
    const itensCarrinho = this.carrinhoService.obterItens();

    const pedidoParaEnviar = {
      cliente: { id: this.clienteId },
      formaPagamento: this.formaPagamento,
      itens: itensCarrinho.map(item => ({
        produto: { id: item.id },
        quantidade: item.quantidade,
        precoUnit: item.subtotal / item.quantidade  
      }))
    };

    this.pedidoService.salvarPedido(pedidoParaEnviar).subscribe(
      (resumo) => {
        this.carrinhoService.limparCarrinho();
        this.router.navigate(['/confirmacao'], { state: { dados: resumo } });
      },
      (erro) => console.error(erro)
    );
  }
}