import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';

@Injectable()
export class TasksService {
  private arquivo = 'tasks.json';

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
    const tarefas = this.lerJson();
    // Correção do erro 't': definido como 'any'
    const achou = tarefas.find((t: any) => t.id === id);
    
    if (!achou) {
      throw new NotFoundException('Tarefa não encontrada');
    }
    return achou;
  }

  create(body: any) {
    const tarefas = this.lerJson();
    const novaTarefa = { id: String(Date.now()), ...body };
    
    tarefas.push(novaTarefa);
    this.salvarJson(tarefas);
    
    return novaTarefa;
  }

  update(id: string, body: any) {
    let tarefas = this.lerJson();
    // Correção do erro 't'
    let index = tarefas.findIndex((t: any) => t.id === id);
    
    if (index === -1) {
      throw new NotFoundException('Não achou a tarefa pra atualizar');
    }
    
    tarefas[index] = { ...tarefas[index], ...body };
    this.salvarJson(tarefas);
    
    return tarefas[index];
  }

  remove(id: string) {
    let tarefas = this.lerJson();
    // Correção do erro 't'
    const listaFiltrada = tarefas.filter((t: any) => t.id !== id);
    
    if (tarefas.length === listaFiltrada.length) {
      throw new NotFoundException('ID não existe');
    }
    
    this.salvarJson(listaFiltrada);
  }
}