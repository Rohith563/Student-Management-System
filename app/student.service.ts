import { Injectable } from '@angular/core';
import { Student } from './student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 1, fullName: 'Aarav Kumar', email: 'aarav@example.com', course: 'Java', age: 21 },
    { id: 2, fullName: 'Meera Rao', email: 'meera@example.com', course: 'Angular', age: 20 }
  ];
  private nextId = 3;

  getAll(): Student[] {
    return [...this.students];
  }

  search(term: string): Student[] {
    const value = term.trim().toLowerCase();
    if (!value) return this.getAll();
    return this.students.filter(s =>
      [s.fullName, s.email, s.course].some(field => field.toLowerCase().includes(value))
    );
  }

  add(student: Omit<Student, 'id'>): void {
    this.students = [...this.students, { ...student, id: this.nextId++ }];
  }

  update(student: Student): void {
    this.students = this.students.map(s => s.id === student.id ? { ...student } : s);
  }

  delete(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}
