package com.querydocs.repository;

import com.querydocs.model.DocumentChunk;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChunkRepository extends JpaRepository<DocumentChunk,Long> {
    List<DocumentChunk> findByDocumentId(Long documentId);
}
