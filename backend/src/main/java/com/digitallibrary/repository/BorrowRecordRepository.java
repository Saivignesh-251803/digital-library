package com.digitallibrary.repository;

import com.digitallibrary.entity.BorrowRecord;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, Long> {
    Page<BorrowRecord> findByBorrowedById(Long userId, Pageable pageable);
    List<BorrowRecord> findByBorrowedByIdAndStatus(Long userId, String status);
    Optional<BorrowRecord> findByBookIdAndBorrowedByIdAndStatus(Long bookId, Long userId, String status);
    long countByStatus(String status);
    long countByBorrowedById(Long userId);
}
