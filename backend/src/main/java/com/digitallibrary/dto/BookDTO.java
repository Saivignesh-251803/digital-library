package com.digitallibrary.dto;

import lombok.*;

import java.time.LocalDateTime;

public class BookDTO {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BookRequest {
        private String title;
        private String author;
        private String isbn;
        private String description;
        private String category;
        private String publisher;
        private Integer publicationYear;
        private String language;
        private Integer totalCopies;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BookResponse {
        private Long id;
        private String title;
        private String author;
        private String isbn;
        private String description;
        private String category;
        private String publisher;
        private Integer publicationYear;
        private String language;
        private Integer totalCopies;
        private Integer availableCopies;
        private String coverImageUrl;
        private String pdfUrl;
        private boolean active;
        private Double rating;
        private Integer ratingCount;
        private LocalDateTime createdAt;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PagedResponse<T> {
        private java.util.List<T> content;
        private int page;
        private int size;
        private long totalElements;
        private int totalPages;
        private boolean last;
    }
}
