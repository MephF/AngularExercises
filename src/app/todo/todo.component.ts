import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  text: string;
  completed: boolean;
  editing: boolean;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {
  tasks: Task[] = [];
  newTaskText = '';
  editingText = '';
  nextId = 1;

  addTask() {
    if (this.newTaskText.trim()) {
      this.tasks.push({
        id: this.nextId++,
        text: this.newTaskText.trim(),
        completed: false,
        editing: false
      });
      this.newTaskText = '';
    }
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  startEdit(task: Task) {
    task.editing = true;
    this.editingText = task.text;
  }

  saveEdit(task: Task) {
    if (this.editingText.trim()) {
      task.text = this.editingText.trim();
    }
    task.editing = false;
  }

  cancelEdit(task: Task) {
    task.editing = false;
  }
}
