package com.example.studentcrud.controller;

import com.example.studentcrud.model.Student;
import com.example.studentcrud.repository.StudentRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // ---------- CREATE ----------
    @PostMapping
    public ResponseEntity<?> createStudent(@Valid @RequestBody Student student) {
        if (studentRepository.existsByRollNo(student.getRollNo())) {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "A student with this Roll No already exists."));
        }
        Student saved = studentRepository.save(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ---------- READ (all) ----------
    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // ---------- READ (one) ----------
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity
                        .status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Student not found.")));
    }

    // ---------- UPDATE ----------
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        return studentRepository.findById(id)
                .<ResponseEntity<?>>map(existing -> {
                    if (updated.getName() != null) existing.setName(updated.getName());
                    if (updated.getRollNo() != null) existing.setRollNo(updated.getRollNo());
                    if (updated.getCourse() != null) existing.setCourse(updated.getCourse());
                    if (updated.getEmail() != null) existing.setEmail(updated.getEmail());
                    return ResponseEntity.ok(studentRepository.save(existing));
                })
                .orElseGet(() -> ResponseEntity
                        .status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Student not found.")));
    }

    // ---------- DELETE ----------
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        return studentRepository.findById(id)
                .<ResponseEntity<?>>map(student -> {
                    studentRepository.delete(student);
                    return ResponseEntity.ok(Map.of(
                            "message", "Student deleted successfully.",
                            "student", student
                    ));
                })
                .orElseGet(() -> ResponseEntity
                        .status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Student not found.")));
    }
}
