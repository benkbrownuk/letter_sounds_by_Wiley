package com.wiley.phonics.controller;

import com.wiley.phonics.model.Progress;
import com.wiley.phonics.repository.ProgressRepository;
import com.wiley.phonics.service.ReportService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/report")
@CrossOrigin(origins = "*")
public class ReportController {

    private final ProgressRepository progressRepository;
    private final ReportService reportService;

    public ReportController(ProgressRepository progressRepository, ReportService reportService) {
        this.progressRepository = progressRepository;
        this.reportService = reportService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<byte[]> getReport(@PathVariable Long userId,
                                            @RequestParam String studentName,
                                            @RequestParam String grade) {
        List<Progress> sessions = progressRepository.findByUserId(userId);
        byte[] pdf = reportService.generatePdf(studentName, grade, sessions);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=report.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
