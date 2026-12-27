import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="container">
      <header>
        <div><p class="eyebrow">TRAINING INSTITUTE</p><h1>Student Management</h1>
        <p class="muted">Register and manage student records.</p></div>
        <div class="count"><strong>{{ students.length }}</strong><span>Total students</span></div>
      </header>

      <section class="panel">
        <h2>{{ editingId === null ? 'Add a student' : 'Edit student' }}</h2>
        <form #studentForm="ngForm" (ngSubmit)="save(studentForm)" novalidate>
          <div class="grid">
            <label>Full name
              <input name="fullName" [(ngModel)]="form.fullName" required minlength="2" #fullName="ngModel">
              <small class="error" *ngIf="fullName.invalid && fullName.touched">Enter at least 2 characters.</small>
            </label>
            <label>Email
              <input name="email" type="email" [(ngModel)]="form.email" required email #email="ngModel">
              <small class="error" *ngIf="email.invalid && email.touched">Enter a valid email.</small>
            </label>
            <label>Course
              <input name="course" [(ngModel)]="form.course" required #course="ngModel">
              <small class="error" *ngIf="course.invalid && course.touched">Course is required.</small>
            </label>
            <label>Age
              <input name="age" type="number" [(ngModel)]="form.age" required min="16" max="100" #age="ngModel">
              <small class="error" *ngIf="age.invalid && age.touched">Age must be between 16 and 100.</small>
            </label>
          </div>
          <div class="actions">
            <button type="submit">{{ editingId === null ? 'Add student' : 'Save changes' }}</button>
            <button type="button" class="secondary" *ngIf="editingId !== null" (click)="reset(studentForm)">Cancel</button>
          </div>
          <p class="success" *ngIf="message">{{ message }}</p>
          <p class="error" *ngIf="error">{{ error }}</p>
        </form>
      </section>

      <section class="panel">
        <div class="list-heading"><h2>Students</h2>
          <input class="search" aria-label="Search students" placeholder="Search name, email or course..."
            [(ngModel)]="term" (ngModelChange)="refresh()">
        </div>
        <div class="table-wrap" *ngIf="visibleStudents.length; else empty">
          <table><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Age</th><th>Actions</th></tr></thead>
            <tbody><tr *ngFor="let s of visibleStudents">
              <td>{{ s.id }}</td><td>{{ s.fullName }}</td><td>{{ s.email }}</td><td>{{ s.course }}</td><td>{{ s.age }}</td>
              <td class="row-actions"><button class="small secondary" (click)="edit(s)">Edit</button>
                <button class="small danger" (click)="remove(s)">Delete</button></td>
            </tr></tbody>
          </table>
        </div>
        <ng-template #empty><p class="empty">No students found. Add a student or change your search.</p></ng-template>
      </section>
      <footer>Assignment 1 · Angular frontend · Sample data is held in memory and resets on refresh.</footer>
    </main>
  `
})
export class AppComponent {
  students: Student[] = [];
  visibleStudents: Student[] = [];
  term = '';
  editingId: number | null = null;
  message = '';
  error = '';
  form = { fullName: '', email: '', course: '', age: 18 };

  constructor(private studentService: StudentService) { this.refresh(); }

  refresh(): void {
    this.students = this.studentService.getAll();
    this.visibleStudents = this.studentService.search(this.term);
  }

  save(formDirective: any): void {
    this.message = ''; this.error = '';
    if (formDirective.invalid || this.form.age < 16 || this.form.age > 100) {
      this.error = 'Please correct the form fields before saving.';
      return;
    }
    const emailUsed = this.students.some(s => s.email.toLowerCase() === this.form.email.toLowerCase() && s.id !== this.editingId);
    if (emailUsed) { this.error = 'That email is already registered.'; return; }
    if (this.editingId === null) {
      this.studentService.add({ ...this.form });
      this.message = 'Student added successfully.';
    } else {
      this.studentService.update({ id: this.editingId, ...this.form });
      this.message = 'Student updated successfully.';
    }
    this.reset(formDirective);
    this.refresh();
  }

  edit(student: Student): void {
    this.editingId = student.id;
    this.form = { fullName: student.fullName, email: student.email, course: student.course, age: student.age };
    this.message = ''; this.error = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  remove(student: Student): void {
    if (confirm(`Delete ${student.fullName}?`)) {
      this.studentService.delete(student.id);
      this.message = 'Student deleted.';
      this.refresh();
    }
  }

  reset(formDirective?: any): void {
    this.editingId = null;
    this.form = { fullName: '', email: '', course: '', age: 18 };
    formDirective?.resetForm(this.form);
  }
}
