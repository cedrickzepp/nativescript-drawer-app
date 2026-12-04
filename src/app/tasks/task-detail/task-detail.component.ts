import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Task, TaskService } from '../task.service';

@Component({
  selector: 'ns-task-detail',
  templateUrl: './task-detail.component.html',
  standalone: false
})
export class TaskDetailComponent implements OnInit {
  task: Task | undefined;

  constructor(private route: ActivatedRoute, private taskService: TaskService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.task = this.taskService.getTaskById(id);
  }
}