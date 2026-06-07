/*
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Custom runtime exception used when a requested resource is not found.
 */
package edu.gmu.studentsurvey.exception;

public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
