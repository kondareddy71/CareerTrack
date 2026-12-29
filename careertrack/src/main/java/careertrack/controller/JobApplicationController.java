package careertrack.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PutMapping;

import careertrack.entity.JobApplication;
import careertrack.service.JobApplicationService;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService applicationService;

    public JobApplicationController(JobApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Apply for a job
    @PostMapping("/apply")
    public JobApplication applyForJob(
            @RequestParam Long candidateId,
            @RequestParam Long jobId) {

        return applicationService.applyForJob(candidateId, jobId);
    }

    // Get all applications
    @GetMapping("/candidate/{candidateId}")
    public List<JobApplication> getApplicationsByCandidate(
            @PathVariable Long candidateId) {

        return applicationService.getApplicationsByCandidate(candidateId);
    }
    
    @PutMapping("/{id}/status")
    public JobApplication updateApplicationStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return applicationService.updateApplicationStatus(id, status.toUpperCase());
    }
    
    @GetMapping("/candidate/{candidateId}/count")
    public String getApplicationCounts(@PathVariable Long candidateId) {

        long applied = applicationService.countApplicationsByStatus(candidateId, "APPLIED");
        long shortlisted = applicationService.countApplicationsByStatus(candidateId, "SHORTLISTED");
        long rejected = applicationService.countApplicationsByStatus(candidateId, "REJECTED");
        long selected = applicationService.countApplicationsByStatus(candidateId, "SELECTED");

        return "Applied: " + applied
                + ", Shortlisted: " + shortlisted
                + ", Rejected: " + rejected
                + ", Selected: " + selected;
    }
    
    
}