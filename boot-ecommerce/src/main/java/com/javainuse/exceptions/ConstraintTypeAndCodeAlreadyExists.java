package com.javainuse.exceptions;

import org.springframework.dao.DataIntegrityViolationException;

public class ConstraintTypeAndCodeAlreadyExists extends DataIntegrityViolationException {

    private static final long serialVersionUID = 1L;

    public ConstraintTypeAndCodeAlreadyExists(String message) {
        super(message);
    }

    public ConstraintTypeAndCodeAlreadyExists(String message, Throwable cause) {
        super(message, cause);
    }
    
}
