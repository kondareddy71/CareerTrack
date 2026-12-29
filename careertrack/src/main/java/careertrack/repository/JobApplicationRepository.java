package careertrack.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import careertrack.entity.JobApplication;

public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {

    boolean existsByCandidateIdAndJobId(Long candidateId, Long jobId);

    List<JobApplication> findByCandidate_Id(Long candidateId);
}