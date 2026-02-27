import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/repositories/UserRepository";

export class InMemoryUserRepository implements UserRepository {
  private users: User[];

  constructor() {
    this.users = [];
    const usuarioEjemplo = new User("1", "John", 1000000000, true);
    this.users.push(usuarioEjemplo);
  }

  async findById(id: string): Promise<User | null> {
    const usuarioEncontrado = this.users.find(function(u) {
      return u.getId() === id;
    });

    if (usuarioEncontrado === undefined) {
      return null;
    }

    return usuarioEncontrado;
  }

  async save(user: User): Promise<void> {
    console.log("-> [DB] Guardando cambios del usuario: " + user.getId());
  }
}