
package careertrack.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import careertrack.entity.Candidate;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {

}
