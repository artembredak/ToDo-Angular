import { Component } from '@angular/core';
import { TodoService } from './todo.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  newTitle = '';
  filter: 'all' | 'active' | 'completed' = 'all';

  constructor(public todoService: TodoService) {}

  get filteredTodos() {
    const todos = this.todoService.todos;
    if (this.filter === 'active') return todos.filter(t => !t.completed);
    if (this.filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }

  get activeCount() {
    return this.todoService.todos.filter(t => !t.completed).length;
  }

  addTodo() {
    const title = this.newTitle.trim();
    if (title) {
      this.todoService.add(title);
      this.newTitle = '';
    }
  }
}
