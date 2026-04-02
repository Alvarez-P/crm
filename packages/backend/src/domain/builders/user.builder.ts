import { User } from '../entities/user.entity';

export class UserBuilder {
  private firstName: string = '';
  private lastName: string = '';
  private email: string = '';
  private isActive: boolean = true;

  withFirstName(firstName: string): UserBuilder {
    this.firstName = firstName;
    return this;
  }

  withLastName(lastName: string): UserBuilder {
    this.lastName = lastName;
    return this;
  }

  withEmail(email: string): UserBuilder {
    this.email = email;
    return this;
  }

  withActive(isActive: boolean): UserBuilder {
    this.isActive = isActive;
    return this;
  }

  build(): User {
    if (!this.firstName || this.firstName.trim() === '') {
      throw new Error('First name is required');
    }
    if (!this.lastName || this.lastName.trim() === '') {
      throw new Error('Last name is required');
    }
    if (!this.email || this.email.trim() === '') {
      throw new Error('Email is required');
    }

    const user = new User();
    user.firstName = this.firstName;
    user.lastName = this.lastName;
    user.email = this.email;
    user.isActive = this.isActive;
    return user;
  }
}
