package com.querydocs.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="user_queries")
public class UserQuery {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    public Long id;

    public Long documentId;

    @Column(columnDefinition="TEXT")
    public String question;

    @Column(columnDefinition="TEXT")
    public String answer;

    @Column(columnDefinition="TEXT")
    public String sources;

    public Instant askedAt = Instant.now();
}
