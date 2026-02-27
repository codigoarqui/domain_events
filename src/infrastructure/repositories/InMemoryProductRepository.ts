import { Product } from "../../domain/entities/Product";
import { ProductRepository } from "../../domain/repositories/ProductRepository";

export class InMemoryProductRepository implements ProductRepository {
  private products: Product[];

  constructor() {
    this.products = [];
    const productoEjemplo = new Product("101", 50, 2);
    this.products.push(productoEjemplo);
  }

  async findById(id: string): Promise<Product | null> {
    const productoEncontrado = this.products.find(function(p) {
      return p.getId() === id;
    });

    if (productoEncontrado === undefined) {
      return null;
    }

    return productoEncontrado;
  }

  async save(product: Product): Promise<void> {
    console.log("-> [DB] Guardando cambios del producto: " + product.getId());
  }
}