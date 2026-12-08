package com.querydocs.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="documents")
public class Document {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    public Long id;

    public String filename;
    public long fileSize;
    public Instant uploadedAt = Instant.now();

    @Column(columnDefinition="TEXT")
    public String content;
}
