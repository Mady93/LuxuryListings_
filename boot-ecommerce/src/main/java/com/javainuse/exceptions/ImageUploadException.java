package com.javainuse.exceptions;

import java.io.IOException;

public class ImageUploadException extends IOException {

    private static final long serialVersionUID = 1L;

    public ImageUploadException() {
        super();
    }

    public ImageUploadException(String message) {
        super(message);
    }

    public ImageUploadException(String message, Throwable cause) {
        super(message, cause);
    }
    
}
