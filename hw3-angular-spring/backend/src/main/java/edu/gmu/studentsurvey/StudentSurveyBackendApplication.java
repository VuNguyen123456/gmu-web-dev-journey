/*
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Spring Boot entry point for the Student Survey backend application.
 */
package edu.gmu.studentsurvey;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Main application class for the backend.
@SpringBootApplication
public class StudentSurveyBackendApplication {

	// Main method to start the Spring Boot application.	
	public static void main(String[] args) {
		// Runs the Spring Boot application.
		SpringApplication.run(StudentSurveyBackendApplication.class, args);
	}
}
