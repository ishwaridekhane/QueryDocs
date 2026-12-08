package com.querydocs.controller;

import com.querydocs.model.*;
import com.querydocs.repository.*;
import com.querydocs.service.DocumentService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.*;

@RestController
@RequestMapping("/api")
public class DocumentController {

    private final DocumentService service;
    private final DocumentRepository documents;
    private final QueryRepository queries;

    public DocumentController(DocumentService service,
                              DocumentRepository documents,
                              QueryRepository queries) {
        this.service=service;
        this.documents=documents;
        this.queries=queries;
    }

    @PostMapping("/documents")
    public Document upload(@RequestParam("file") MultipartFile file)
        throws Exception {
        return service.upload(file);
    }

    @GetMapping("/documents")
    public List<Document> documents() {
        return documents.findAll();
    }

    @PostMapping("/documents/{id}/ask")
    public UserQuery ask(@PathVariable Long id,
                         @RequestBody Map<String,String> request) {
        return service.ask(id,request.get("question"));
    }

    @GetMapping("/documents/{id}/history")
    public List<UserQuery> history(@PathVariable Long id) {
        return queries.findByDocumentIdOrderByIdAsc(id);
    }
}
