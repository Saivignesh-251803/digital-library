package com.digitallibrary.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "books")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String author;

    @Column(unique = true)
    private String isbn;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String category;

    private String publisher;

    private Integer publicationYear;

    private String language;

    @Builder.Default
    private Integer totalCopies = 1;

    @Builder.Default
    private Integer availableCopies = 1;

    private String coverImageUrl;

    private String coverImagePublicId;

    private String pdfUrl;

    private String pdfPublicId;

    @Builder.Default
    private boolean active = true;

    private Double rating;

    @Builder.Default
    private Integer ratingCount = 0;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "book", fetch = FetchType.LAZY)
    private List<BorrowRecord> borrowRecords;
}
