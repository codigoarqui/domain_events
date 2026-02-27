export class Product {
    private id: string;
    private price: number;
    private stock: number;

    constructor(id: string, price: number, stock: number) {
        this.id = id;
        this.price = price;
        this.stock = stock;
    }

    public getId(): string {
        return this.id;
    }

    public getPrice(): number {
        return this.price;
    }

    public getStock(): number {
        return this.stock;
    }
    
    public descontarStock(cantidad: number): void {
        if (cantidad <= 0){
            throw new Error('La cantidad debe ser mayor a cero')
        }

        if (this.stock < cantidad){
            throw new Error('No hay stock suficiente para este producto')
        }

        this.stock -= cantidad
    }
}