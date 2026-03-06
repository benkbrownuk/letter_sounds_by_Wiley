package com.wiley.phonics.service;

import com.wiley.phonics.model.Progress;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.List;

@Service
public class ReportService {

    // Simple text-based PDF placeholder (you can swap in a real PDF library later)
    public byte[] generatePdf(String studentName, String grade, List<Progress> sessions) {
        StringBuilder sb = new StringBuilder();
        sb.append("Report for ").append(studentName)
          .append(" (Grade ").append(grade).append(")\n\n");
        for (Progress p : sessions) {
            sb.append(p.getTimestamp())
              .append(" | Mode: ").append(p.getMode())
              .append(" | Accuracy: ").append(p.getAccuracy())
              .append(" | Speed: ").append(p.getSpeed())
              .append(" | Score: ").append(p.getScore())
              .append("\n");
        }
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        try {
            baos.write(sb.toString().getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            e.printStackTrace();
        }
        return baos.toByteArray();
    }
}
