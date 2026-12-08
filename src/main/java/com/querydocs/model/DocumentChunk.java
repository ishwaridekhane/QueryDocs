package com.querydocs.model;

import jakarta.persistence.*;

@Entity
@Table(name="document_chunks")
public class DocumentChunk {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    public Long id;

    public Long documentId;
    public int chunkNumber;

    @Column(columnDefinition="TEXT")
    public String content;

    @Column(columnDefinition="TEXT")
    public String embedding;
}
