export class User {
  constructor(
    public readonly id: string,
    public firtName: string,
    public lastName: string,
    public email: string,
  ) {
    this.id = id;
    this.firtName = firtName;
    this.lastName = lastName;
    this.email = email;
  }
}
