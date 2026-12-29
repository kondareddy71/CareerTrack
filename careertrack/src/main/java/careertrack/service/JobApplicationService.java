
package careertrack.service;

import java.util.List;

import org.springframework.stereotype.Service;

import careertrack.entity.Candidate;
import careertrack.entity.Job;
import careertrack.entity.JobApplication;

import careertrack.repository.CandidateRepository;
import careertrack.repository.JobRepository;
import careertrack.repository.JobApplicationRepository;

import careertrack.exception.ResourceNotFoundException;

@Service
public class JobApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final CandidateRepository candidateRepository;
    private final JobRepository jobRepository;

    public JobApplicationService(
            JobApplicationRepository applicationRepository,
            CandidateRepository candidateRepository,
            JobRepository jobRepository) {

        this.applicationRepository = applicationRepository;
        this.candidateRepository = candidateRepository;
        this.jobRepository = jobRepository;
    }

    // Apply for a job
    public JobApplication applyForJob(Long candidateId, Long jobId) {

        Candidate candidate = candidateRepository.findById(candidateId).orElse(null);

        if (candidate == null) {
            throw new ResourceNotFoundException("Candidate not found");
        }

        Job job = jobRepository.findById(jobId).orElse(null);

        if (job == null) {
            throw new ResourceNotFoundException("Job not found");
        }

        boolean alreadyApplied =
                applicationRepository.existsByCandidateIdAndJobId(candidateId, jobId);

        if (alreadyApplied) {
            throw new RuntimeException("You have already applied for this job");
        }

        JobApplication application = new JobApplication();
        application.setCandidate(candidate);
        application.setJob(job);
        application.setStatus("APPLIED");

        return applicationRepository.save(application);
    }

    // Get all applications
    public List<JobApplication> getApplicationsByCandidate(Long candidateId) {

        Candidate candidate = candidateRepository.findById(candidateId).orElse(null);

        if (candidate == null) {
            throw new ResourceNotFoundException("Candidate not found");
        }

        return applicationRepository.findByCandidate_Id(candidateId);
    }
    // Update application status
    public JobApplication updateApplicationStatus(Long id, String status) {

        JobApplication application = applicationRepository.findById(id).orElse(null);

        if (application == null) {
            throw new ResourceNotFoundException("Application not found");
        }

        if (status == null || (!status.equals("APPLIED")
                && !status.equals("SHORTLISTED")
                && !status.equals("REJECTED")
                && !status.equals("SELECTED"))) {

            throw new IllegalArgumentException("Invalid application status");
        }

        application.setStatus(status);

        return applicationRepository.save(application);
    }
    
    public long countApplicationsByStatus(Long candidateId, String status) {

        Candidate candidate = candidateRepository.findById(candidateId).orElse(null);

        if (candidate == null) {
            throw new ResourceNotFoundException("Candidate not found");
        }

        return applicationRepository.findByCandidate_Id(candidateId)
                .stream()
                .filter(application -> application.getStatus().equals(status))
                .count();
    }
}
