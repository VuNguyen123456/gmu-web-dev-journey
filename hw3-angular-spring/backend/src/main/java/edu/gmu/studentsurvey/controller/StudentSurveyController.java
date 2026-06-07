/*
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * REST controller that creates, reads, updates, and deletes student survey submissions.
 */
package edu.gmu.studentsurvey.controller;

import edu.gmu.studentsurvey.model.StudentSurvey;
import edu.gmu.studentsurvey.repository.StudentSurveyRepository;
import edu.gmu.studentsurvey.exception.ResourceNotFoundException;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PutMapping;

import java.util.List;
import java.util.ArrayList;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/surveys")
// Allow Angular dev server to call this API during local development.
@CrossOrigin(origins = "http://localhost:4200")
public class StudentSurveyController {

    // Repository for database operations.
    private StudentSurveyRepository repository;

    // Constructor for dependency injection.
    public StudentSurveyController(StudentSurveyRepository repository) {
        super();
        this.repository = repository;
    }

    // Creates a new survey entry in the database.
    @PostMapping
    public StudentSurvey createSurvey(@RequestBody StudentSurvey survey) {
        // Persists both main survey fields and likedMost collection.
        return repository.save(survey);
    }

    // Retrieves all survey entries from the database.
    @GetMapping
    public List<StudentSurvey> getAllSurveys() {
        return repository.findAll();
    }

    // Retrieves one survey entry by id.
    @GetMapping("/{id}")
    public StudentSurvey getSurveyById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Survey not found with id: " + id));
    }

    // Updates an existing survey entry.
    @PutMapping("/{id}")
    public StudentSurvey updateSurvey(@PathVariable Long id, @RequestBody StudentSurvey survey) {
        StudentSurvey existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Survey not found with id: " + id));

        // For PUT we replace all fields; if likedMost is missing, treat it as empty.
        existing.setFirstName(survey.getFirstName());
        existing.setLastName(survey.getLastName());
        existing.setStreetAddress(survey.getStreetAddress());
        existing.setCity(survey.getCity());
        existing.setState(survey.getState());
        existing.setZip(survey.getZip());
        existing.setTelephone(survey.getTelephone());
        existing.setEmail(survey.getEmail());
        existing.setSurveyDate(survey.getSurveyDate());

        existing.setLikedMost(survey.getLikedMost() == null ? new ArrayList<>() : survey.getLikedMost());

        existing.setInterestSource(survey.getInterestSource());
        existing.setRecommendation(survey.getRecommendation());
        existing.setComments(survey.getComments());

        return repository.save(existing);
    }

    // Deletes an existing survey entry.
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSurvey(@PathVariable Long id) {
        StudentSurvey existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Survey not found with id: " + id));

        repository.delete(existing);
        return ResponseEntity.noContent().build(); // 204
    }
}
