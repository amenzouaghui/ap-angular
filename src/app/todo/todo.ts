import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
})
export class Todo {
  todos = [
    { id: 1, task: 'Présenter les composants Angular', state: 'done' },
    { id: 2, task: 'Présenter les mécanisme de binding', state: 'pending' },
    { id: 3, task: 'Introduction aux directives', state: 'pending' },
  ];
  task = '';
  taskModified = '';
  isEditing = false;
  editingId: number | null = null;

  ajouterTodo = () => {
    if (!this.task.trim()) {
      alert('Task name is empty');
      return;
    }
    const newTodo = {
      id: this.todos.length + 1,
      task: this.task,
      state: 'pending',
    };
    this.todos.push(newTodo);
    this.task = '';
  };

  changeState = (id: number) => {
    const todo = this.todos.find((todo) => todo.id === id);
    if (todo) {
      todo.state = todo.state === 'done' ? 'pending' : 'done';
    }
  };

  startEditing = (id: number) => {
    this.isEditing = true;
    this.editingId = id;
    const todo = this.todos.find((todo) => todo.id === id);
    if (todo) {
      this.taskModified = todo.task;
    }
  };

  modifierTodo = () => {
    if (this.editingId !== null) {
      const todo = this.todos.find((todo) => todo.id === this.editingId);
      if (todo) {
        todo.task = this.taskModified;
      }
      this.isEditing = false;
      this.editingId = null;
      this.taskModified = '';
    }
  };

  supprimerTodo = (id: number) => {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  };
}
