
package careertrack.service;

import java.util.List;

import org.springframework.stereotype.Service;

import careertrack.entity.Candidate;
import careertrack.repository.CandidateRepository;
import careertrack.exception.ResourceNotFoundException;

@Service
public class CandidateService {

    private final CandidateRepository candidateRepository;

    // Constructor injection
    public CandidateService(CandidateRepository candidateRepository) {
        this.candidateRepository = candidateRepository;
    }

    // Get all candidates
    public List<Candidate> getAllCandidates() {
        return candidateRepository.findAll();
    }

    // Register a candidate
    public Candidate saveCandidate(Candidate candidate) {
        return candidateRepository.save(candidate);
    }
    
    public Candidate getCandidateById(Long id) {
        return candidateRepository.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Candidate not found with ID: " + id));
    }
    
    public Candidate updateCandidate(Long id, Candidate updatedCandidate) {

        Candidate existingCandidate = candidateRepository.findById(id).orElse(null);

        if (existingCandidate == null) {
            return null;
        }

        existingCandidate.setFullName(updatedCandidate.getFullName());
        existingCandidate.setEmail(updatedCandidate.getEmail());
        existingCandidate.setQualification(updatedCandidate.getQualification());
        existingCandidate.setSkills(updatedCandidate.getSkills());

        return candidateRepository.save(existingCandidate);
    }
    
    public void deleteCandidate(Long id) {
        candidateRepository.deleteById(id);
    }

}
