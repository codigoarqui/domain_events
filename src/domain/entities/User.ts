export class User {
    private id: string;
    private name: string;
    private balance: number;
    private isVip: boolean;

    constructor(id: string, name: string, balance: number, isVip: boolean) {
        this.id = id;
        this.name = name;
        this.balance = balance;
        this.isVip = isVip;
    }

    public getId(): string {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public setBalance(nuevoBalance: number): void {
        this.balance = nuevoBalance;
    }

    public getIsVip(): boolean {
        return this.isVip;
    }

    public retirarCredito(monto: number): void {
        if (monto <= 0) {
            throw new Error('El monto a retirar debe ser mayor a cero')
        }

        if (this.balance < monto){
            throw new Error('Saldo insuficiente para realizar la compra')
        }

        this.balance -= monto
    }
}