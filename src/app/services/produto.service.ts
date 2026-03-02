import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from '../models/produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  // URL do seu Controller Java
  private readonly API = 'http://localhost:8080/products';

  constructor(private http: HttpClient) { }

  // Método para buscar a lista de produtos normalizada
  listarTodos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.API);
  }
}