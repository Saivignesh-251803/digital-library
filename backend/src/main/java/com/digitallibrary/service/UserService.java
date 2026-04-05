package com.digitallibrary.service;

import com.digitallibrary.dto.UserDTO.*;
import com.digitallibrary.entity.User;
import com.digitallibrary.entity.enums.Role;
import com.digitallibrary.repository.BookRepository;
import com.digitallibrary.repository.BorrowRecordRepository;
import com.digitallibrary.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final BookRepository bookRepository;
    private final BorrowRecordRepository borrowRecordRepository;

    public UserResponse createUser(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }
        Role role = request.getRole() != null ? Role.valueOf(request.getRole().toUpperCase()) : Role.USER;
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(role)
                .active(true)
                .build();
        return toResponse(userRepository.save(user));
    }

    public com.digitallibrary.dto.BookDTO.PagedResponse<UserResponse> getAllUsers(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<User> users = userRepository.findAll(pageable);
        List<UserResponse> content = users.getContent().stream().map(this::toResponse).collect(Collectors.toList());
        return new com.digitallibrary.dto.BookDTO.PagedResponse<>(content, users.getNumber(), users.getSize(),
                users.getTotalElements(), users.getTotalPages(), users.isLast());
    }

    public com.digitallibrary.dto.BookDTO.PagedResponse<UserResponse> searchUsers(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<User> users = userRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(query, query, pageable);
        List<UserResponse> content = users.getContent().stream().map(this::toResponse).collect(Collectors.toList());
        return new com.digitallibrary.dto.BookDTO.PagedResponse<>(content, users.getNumber(), users.getSize(),
                users.getTotalElements(), users.getTotalPages(), users.isLast());
    }

    public UserResponse getUserById(Long id) {
        return toResponse(userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found")));
    }

    public UserResponse updateUser(Long id, UpdateUserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (request.getName() != null) user.setName(request.getName());
        if (request.getPhone() != null) user.setPhone(request.getPhone());
        if (request.getActive() != null) user.setActive(request.getActive());
        return toResponse(userRepository.save(user));
    }

    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(false);
        userRepository.save(user);
    }

    public DashboardStats getDashboardStats() {
        return DashboardStats.builder()
                .totalBooks(bookRepository.count())
                .availableBooks(bookRepository.countByAvailableCopiesGreaterThan(0))
                .totalUsers(userRepository.countByRole(Role.USER))
                .activeUsers(userRepository.countByActive(true))
                .totalBorrows(borrowRecordRepository.count())
                .activeBorrows(borrowRecordRepository.countByStatus("BORROWED"))
                .build();
    }

    private UserResponse toResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .active(user.isActive())
                .profilePicture(user.getProfilePicture())
                .phone(user.getPhone())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
