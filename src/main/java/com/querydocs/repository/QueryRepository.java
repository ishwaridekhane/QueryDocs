package com.querydocs.repository;

import com.querydocs.model.UserQuery;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QueryRepository extends JpaRepository<UserQuery,Long> {
    List<UserQuery> findByDocumentIdOrderByIdAsc(Long documentId);
}
