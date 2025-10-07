import { User } from './users.entity';

export const USER_REPOSITORY = 'USER_REPOSITORY';

export interface UserRepository {
  create(user: User): Promise<User>;
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  update(id: string, user: User): Promise<User | null>;
  delete(id: string): Promise<void>;
}

// export class NestUserRepository implements UserRepository {
//   constructor(private readonly dataSource: DataSource) {}

//   create(user: User): Promise<User> {
//     return Promise.resolve(user);
//   }
//   findAll(): Promise<User[]> {
//     return Promise.resolve([]);
//   }
//   findById(id: string): Promise<User | null> {
//     return Promise.resolve(null);
//   }
//   update(id: string, user: User): Promise<User | null> {
//     return Promise.resolve(null);
//   }
//   delete(id: string): Promise<void> {
//     return Promise.resolve();
//   }
// }

export class InMemoryUserRepository implements UserRepository {
  private users: User[] = [];

  async create(user: User): Promise<User> {
    const id = this.users.length + 1;
    const newUser = new User(
      id.toString(),
      user.firtName,
      user.lastName,
      user.email,
    );
    this.users.push(newUser);
    return newUser;
  }

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async findById(id: string): Promise<User | null> {
    const user = this.users.find((u) => u.id === id);
    return user || null;
  }

  async update(id: string, user: User): Promise<User | null> {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) {
      return null;
    }
    this.users[index] = { ...this.users[index], ...user, id };
    return this.users[index];
  }

  async delete(id: string): Promise<void> {
    const index = this.users.findIndex((u) => u.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
    }
  }
}
