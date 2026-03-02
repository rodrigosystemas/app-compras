export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: string; // Vem como "R$ 109,95"
  estoque: string;
  imagem: string;
}

export interface ItemCarrinho extends Produto {
  quantidade: number;
  subtotal: number;
}