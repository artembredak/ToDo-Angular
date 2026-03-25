import { Injectable } from '@angular/core';
import { Todo } from './todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private nextId = 1;
  todos: Todo[] = [];

  add(title: string): void {
    this.todos.push({ id: this.nextId++, title, completed: false });
  }

  toggle(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
  }

  remove(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  clearCompleted(): void {
    this.todos = this.todos.filter(t => !t.completed);
  }
}
