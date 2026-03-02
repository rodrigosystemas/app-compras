import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  private readonly API = 'http://localhost:8080/orders';

  constructor(private http: HttpClient) { }

  salvarPedido(pedido: any): Observable<any> {
    return this.http.post(this.API, pedido);
  }
}