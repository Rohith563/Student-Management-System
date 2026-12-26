# Student-Management-System
Student Management UI is an Angular-based web application for managing student records. It supports CRUD operations such as adding, viewing, searching, updating, and deleting student details. Built using Angular, TypeScript, HTML, and CSS, it demonstrates components, services, data binding, and form validation.
# Assignment 1 — Angular Frontend

## Features
- Dashboard total count
- Add, list, search, edit and delete students
- Required, email, name-length and age validation
- Confirmation before deletion
- Responsive layout
- Student data is held in an in-memory Angular service

## Run
Requires Node.js 20+.
```bash
npm install
npm start
```
Visit `http://localhost:4200`.

## Try these tests
1. Add a student with valid details.
2. Try an invalid email and an age outside 16–100.
3. Search by name, email and course.
4. Edit a student's course.
5. Delete a student and cancel/confirm the prompt.
6. Refresh the browser and observe that sample in-memory changes reset.

## Concepts to explain
Component, template, service, dependency injection, `[(ngModel)]`, `*ngFor`, `*ngIf`, event binding and validation.
