/*
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Spring Data JPA repository for persisting and querying student surveys.
 */
package edu.gmu.studentsurvey.repository;

import edu.gmu.studentsurvey.model.StudentSurvey;
import org.springframework.data.jpa.repository.JpaRepository;

// Inherits CRUD methods like save(), findAll(), findById(), deleteById().
public interface StudentSurveyRepository extends JpaRepository<StudentSurvey, Long> {
}
