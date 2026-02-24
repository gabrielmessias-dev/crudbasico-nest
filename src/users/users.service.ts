import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  // Cadastros pré-prontos
  private users: User[] = [
    { id: 1, name: 'Lionel Messi', email: 'messi@email.com' },
    { id: 2, name: 'Neymar Junior', email: 'adultoney@email.com' },
    { id: 3, name: 'Vinícius Júnior', email: 'vinijr@email.com' },
  ];

  // "AUTO_INCREMENT" do banco local
  private idCounter = 4;

  create(createUserDto: CreateUserDto) {
    const newUser: User = {
      id: this.idCounter++,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new Error(`Usuário com ID ${id} não encontrado.`);
    }
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    const userIndex = this.users.findIndex((u) => u.id === id);
    
    if (userIndex === -1) {
      throw new Error(`Usuário com ID ${id} não encontrado.`);
    }

    // Mescla os dados antigos com os dados novos enviados no body
    this.users[userIndex] = { 
      ...this.users[userIndex], 
      ...updateUserDto 
    };
    
    return this.users[userIndex];
  }

  remove(id: number) {
    const userIndex = this.users.findIndex((u) => u.id === id);
    
    if (userIndex === -1) {
      throw new Error(`Usuário com ID ${id} não encontrado.`);
    }

    // Remove 1 elemento a partir do index encontrado
    this.users.splice(userIndex, 1);
    
    // Retorna algo indicando sucesso, ou apenas void
    return { message: `Usuário #${id} removido com sucesso!` };
  }
}
