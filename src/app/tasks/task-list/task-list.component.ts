import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { isAndroid } from '@nativescript/core';
import { Task, TaskService } from '../task.service';

@Component({
  selector: 'ns-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
  standalone: false
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  platformMessage: string = '';

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
    if (isAndroid) {
      this.platformMessage = 'Vista optimizada para Android';
    }
  }

  onTaskTap(task: Task): void {
    this.router.navigate(['/tasks', task.id]);
  }
}