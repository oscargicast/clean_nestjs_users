import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './users.entity';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockUsersService = {
    createUser: jest.fn(),
    findAllUsers: jest.fn(),
    findUserById: jest.fn(),
    updateUser: jest.fn(),
    deleteUser: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createUser', () => {
    it('should create a user', async () => {
      const user = new User('1', 'John', 'Doe', 'john@example.com');
      mockUsersService.createUser.mockResolvedValue(user);

      const result = await controller.createUser(user);

      expect(result).toEqual(user);
      expect(mockUsersService.createUser).toHaveBeenCalledWith(user);
      expect(mockUsersService.createUser).toHaveBeenCalledTimes(1);
    });
  });

  describe('getAllUsers', () => {
    it('should return empty array', async () => {
      mockUsersService.findAllUsers.mockResolvedValue([]);

      const result = await controller.getAllUsers();

      expect(result).toEqual([]);
      expect(mockUsersService.findAllUsers).toHaveBeenCalledTimes(1);
    });

    it('should return array of users', async () => {
      const users = [
        new User('1', 'John', 'Doe', 'john@example.com'),
        new User('2', 'Jane', 'Smith', 'jane@example.com'),
      ];
      mockUsersService.findAllUsers.mockResolvedValue(users);

      const result = await controller.getAllUsers();

      expect(result).toEqual(users);
      expect(result).toHaveLength(2);
      expect(mockUsersService.findAllUsers).toHaveBeenCalledTimes(1);
    });
  });

  describe('getUserById', () => {
    it('should return null when user not found', async () => {
      mockUsersService.findUserById.mockResolvedValue(null);

      const result = await controller.getUserById('999');

      expect(result).toBeNull();
      expect(mockUsersService.findUserById).toHaveBeenCalledWith('999');
      expect(mockUsersService.findUserById).toHaveBeenCalledTimes(1);
    });

    it('should return user when found', async () => {
      const user = new User('1', 'John', 'Doe', 'john@example.com');
      mockUsersService.findUserById.mockResolvedValue(user);

      const result = await controller.getUserById('1');

      expect(result).toEqual(user);
      expect(mockUsersService.findUserById).toHaveBeenCalledWith('1');
      expect(mockUsersService.findUserById).toHaveBeenCalledTimes(1);
    });
  });

  describe('updateUser', () => {
    it('should return null when user not found', async () => {
      const user = new User('999', 'John', 'Doe', 'john@example.com');
      mockUsersService.updateUser.mockResolvedValue(null);

      const result = await controller.updateUser('999', user);

      expect(result).toBeNull();
      expect(mockUsersService.updateUser).toHaveBeenCalledWith('999', user);
      expect(mockUsersService.updateUser).toHaveBeenCalledTimes(1);
    });

    it('should update and return user when found', async () => {
      const user = new User('1', 'Jane', 'Smith', 'jane@example.com');
      mockUsersService.updateUser.mockResolvedValue(user);

      const result = await controller.updateUser('1', user);

      expect(result).toEqual(user);
      expect(mockUsersService.updateUser).toHaveBeenCalledWith('1', user);
      expect(mockUsersService.updateUser).toHaveBeenCalledTimes(1);
    });
  });

  describe('deleteUser', () => {
    it('should call service deleteUser', async () => {
      mockUsersService.deleteUser.mockResolvedValue(undefined);

      await controller.deleteUser('1');

      expect(mockUsersService.deleteUser).toHaveBeenCalledWith('1');
      expect(mockUsersService.deleteUser).toHaveBeenCalledTimes(1);
    });

    it('should not throw when user not found', async () => {
      mockUsersService.deleteUser.mockResolvedValue(undefined);

      await expect(controller.deleteUser('999')).resolves.not.toThrow();
      expect(mockUsersService.deleteUser).toHaveBeenCalledWith('999');
    });
  });
});
