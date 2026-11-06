import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';

@Injectable()
export class UsersService {
  private arquivo = 'users.json';

  constructor() {
    if (!fs.existsSync(this.arquivo)) {
      fs.writeFileSync(this.arquivo, '[]');
    }
  }

  private lerJson() {
    const conteudo = fs.readFileSync(this.arquivo, 'utf-8');
    return JSON.parse(conteudo);
  }

  private salvarJson(dados: any) {
    fs.writeFileSync(this.arquivo, JSON.stringify(dados, null, 2));
  }

  findAll() {
    return this.lerJson();
  }

  findOne(id: string) {
    const usuarios = this.lerJson();
    // Correção: (u: any)
    const achou = usuarios.find((u: any) => u.id === id);
    
    if (!achou) {
      throw new NotFoundException('Usuário não encontrado');
    }
    return achou;
  }

  create(body: any) {
    const usuarios = this.lerJson();
    const novoUsuario = { id: String(Date.now()), ...body };
    
    usuarios.push(novoUsuario);
    this.salvarJson(usuarios);
    
    return novoUsuario;
  }

  update(id: string, body: any) {
    let usuarios = this.lerJson();
    // Correção: (u: any)
    let index = usuarios.findIndex((u: any) => u.id === id);
    
    if (index === -1) {
      throw new NotFoundException('Não achou o usuário pra atualizar');
    }
    
    usuarios[index] = { ...usuarios[index], ...body };
    this.salvarJson(usuarios);
    
    return usuarios[index];
  }

  remove(id: string) {
    let usuarios = this.lerJson();
    // Correção: (u: any)
    const listaFiltrada = usuarios.filter((u: any) => u.id !== id);
    
    if (usuarios.length === listaFiltrada.length) {
      throw new NotFoundException('ID não existe');
    }
    
    this.salvarJson(listaFiltrada);
  }
}