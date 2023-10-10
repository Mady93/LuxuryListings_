package com.javainuse.exceptions;

import org.springframework.dao.DataIntegrityViolationException;

public class EmailAlreadyExist extends DataIntegrityViolationException {

    private static final long serialVersionUID = 1L;

	public EmailAlreadyExist(String msg) {
        super(msg);
    }

	public EmailAlreadyExist(String msg, Throwable cause) {
		super(msg, cause);
	}
}