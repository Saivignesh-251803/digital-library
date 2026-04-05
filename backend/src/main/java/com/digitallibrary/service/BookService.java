package com.digitallibrary.service;

import com.digitallibrary.dto.BookDTO.*;
import com.digitallibrary.entity.Book;
import com.digitallibrary.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;
    private final CloudinaryService cloudinaryService;

    public BookResponse createBook(BookRequest request, MultipartFile coverImage, MultipartFile pdf) {
        if (request.getIsbn() != null && bookRepository.existsByIsbn(request.getIsbn())) {
            throw new RuntimeException("Book with this ISBN already exists");
        }

        Book book = Book.builder()
                .title(request.getTitle())
                .author(request.getAuthor())
                .isbn(request.getIsbn())
                .description(request.getDescription())
                .category(request.getCategory())
                .publisher(request.getPublisher())
                .publicationYear(request.getPublicationYear())
                .language(request.getLanguage())
                .totalCopies(request.getTotalCopies() != null ? request.getTotalCopies() : 1)
                .availableCopies(request.getTotalCopies() != null ? request.getTotalCopies() : 1)
                .build();

        if (coverImage != null && !coverImage.isEmpty()) {
            String[] result = cloudinaryService.uploadImage(coverImage, "books/covers");
            book.setCoverImageUrl(result[0]);
            book.setCoverImagePublicId(result[1]);
        }

        if (pdf != null && !pdf.isEmpty()) {
            String[] result = cloudinaryService.uploadFile(pdf, "books/pdfs");
            book.setPdfUrl(result[0]);
            book.setPdfPublicId(result[1]);
        }

        return toResponse(bookRepository.save(book));
    }

    public BookResponse updateBook(Long id, BookRequest request, MultipartFile coverImage, MultipartFile pdf) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setIsbn(request.getIsbn());
        book.setDescription(request.getDescription());
        book.setCategory(request.getCategory());
        book.setPublisher(request.getPublisher());
        book.setPublicationYear(request.getPublicationYear());
        book.setLanguage(request.getLanguage());
        if (request.getTotalCopies() != null) {
            int diff = request.getTotalCopies() - book.getTotalCopies();
            book.setTotalCopies(request.getTotalCopies());
            book.setAvailableCopies(Math.max(0, book.getAvailableCopies() + diff));
        }

        if (coverImage != null && !coverImage.isEmpty()) {
            if (book.getCoverImagePublicId() != null) cloudinaryService.deleteFile(book.getCoverImagePublicId());
            String[] result = cloudinaryService.uploadImage(coverImage, "books/covers");
            book.setCoverImageUrl(result[0]);
            book.setCoverImagePublicId(result[1]);
        }

        if (pdf != null && !pdf.isEmpty()) {
            if (book.getPdfPublicId() != null) cloudinaryService.deleteFile(book.getPdfPublicId());
            String[] result = cloudinaryService.uploadFile(pdf, "books/pdfs");
            book.setPdfUrl(result[0]);
            book.setPdfPublicId(result[1]);
        }

        return toResponse(bookRepository.save(book));
    }

    public void deleteBook(Long id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
        book.setActive(false);
        bookRepository.save(book);
    }

    public BookResponse getBookById(Long id) {
        return toResponse(bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found")));
    }

    public PagedResponse<BookResponse> getAllBooks(int page, int size, String sortBy) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<Book> books = bookRepository.findByActiveTrue(pageable);
        return toPagedResponse(books);
    }

    public PagedResponse<BookResponse> searchBooks(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Book> books = bookRepository.searchBooks(query, pageable);
        return toPagedResponse(books);
    }

    public PagedResponse<BookResponse> getBooksByCategory(String category, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Book> books = bookRepository.findByCategoryAndActiveTrue(category, pageable);
        return toPagedResponse(books);
    }

    public List<String> getAllCategories() {
        return bookRepository.findAllCategories();
    }

    private BookResponse toResponse(Book book) {
        return BookResponse.builder()
                .id(book.getId())
                .title(book.getTitle())
                .author(book.getAuthor())
                .isbn(book.getIsbn())
                .description(book.getDescription())
                .category(book.getCategory())
                .publisher(book.getPublisher())
                .publicationYear(book.getPublicationYear())
                .language(book.getLanguage())
                .totalCopies(book.getTotalCopies())
                .availableCopies(book.getAvailableCopies())
                .coverImageUrl(book.getCoverImageUrl())
                .pdfUrl(book.getPdfUrl())
                .active(book.isActive())
                .rating(book.getRating())
                .ratingCount(book.getRatingCount())
                .createdAt(book.getCreatedAt())
                .build();
    }

    private PagedResponse<BookResponse> toPagedResponse(Page<Book> page) {
        List<BookResponse> content = page.getContent().stream().map(this::toResponse).collect(Collectors.toList());
        return new PagedResponse<>(content, page.getNumber(), page.getSize(),
                page.getTotalElements(), page.getTotalPages(), page.isLast());
    }
}
