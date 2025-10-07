import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { InMemoryUserRepository, USER_REPOSITORY } from './users.repository';
import { User } from './users.entity';

describe('UsersService', () => {
  let service: UsersService;
  let repository: InMemoryUserRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: USER_REPOSITORY,
          useClass: InMemoryUserRepository,
        },
        UsersService,
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get<InMemoryUserRepository>(USER_REPOSITORY);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createUser', () => {
    it('should create a user', async () => {
      const user = new User('', 'John', 'Doe', 'john@example.com');
      const result = await service.createUser(user);

      expect(result).toBeDefined();
      expect(result.id).toBe('1');
      expect(result.firtName).toBe('John');
      expect(result.lastName).toBe('Doe');
      expect(result.email).toBe('john@example.com');
    });
  });

  describe('findAllUsers', () => {
    it('should return empty array when no users', async () => {
      const result = await service.findAllUsers();
      expect(result).toEqual([]);
    });

    it('should return all users', async () => {
      await service.createUser(new User('', 'John', 'Doe', 'john@example.com'));
      await service.createUser(
        new User('', 'Jane', 'Smith', 'jane@example.com'),
      );

      const result = await service.findAllUsers();
      expect(result).toHaveLength(2);
      expect(result[0].firtName).toBe('John');
      expect(result[1].firtName).toBe('Jane');
    });
  });

  describe('findUserById', () => {
    it('should return null when user not found', async () => {
      const result = await service.findUserById('999');
      expect(result).toBeNull();
    });

    it('should return user when found', async () => {
      const created = await service.createUser(
        new User('', 'John', 'Doe', 'john@example.com'),
      );
      const result = await service.findUserById(created.id);

      expect(result).toBeDefined();
      expect(result?.id).toBe(created.id);
      expect(result?.firtName).toBe('John');
    });
  });

  describe('updateUser', () => {
    it('should return null when user not found', async () => {
      const result = await service.updateUser(
        '999',
        new User('999', 'John', 'Doe', 'john@example.com'),
      );
      expect(result).toBeNull();
    });

    it('should update user when found', async () => {
      const created = await service.createUser(
        new User('', 'John', 'Doe', 'john@example.com'),
      );
      const updated = await service.updateUser(
        created.id,
        new User(created.id, 'Jane', 'Smith', 'jane@example.com'),
      );

      expect(updated).toBeDefined();
      expect(updated?.id).toBe(created.id);
      expect(updated?.firtName).toBe('Jane');
      expect(updated?.lastName).toBe('Smith');
      expect(updated?.email).toBe('jane@example.com');
    });
  });

  describe('deleteUser', () => {
    it('should not throw when user not found', async () => {
      await expect(service.deleteUser('999')).resolves.not.toThrow();
    });

    it('should delete user when found', async () => {
      const created = await service.createUser(
        new User('', 'John', 'Doe', 'john@example.com'),
      );
      await service.deleteUser(created.id);

      const result = await service.findUserById(created.id);
      expect(result).toBeNull();
    });

    it('should decrease users count after deletion', async () => {
      await service.createUser(new User('', 'John', 'Doe', 'john@example.com'));
      await service.createUser(
        new User('', 'Jane', 'Smith', 'jane@example.com'),
      );

      let users = await service.findAllUsers();
      expect(users).toHaveLength(2);

      await service.deleteUser('1');

      users = await service.findAllUsers();
      expect(users).toHaveLength(1);
      expect(users[0].firtName).toBe('Jane');
    });
  });
});
