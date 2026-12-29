package careertrack.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import careertrack.entity.Candidate;
import careertrack.entity.Job;
import careertrack.service.CandidateService;
import careertrack.service.JobService;
import careertrack.matching.SkillMatchingService;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/matching")
public class SkillMatchingController {

    private final CandidateService candidateService;
    private final JobService jobService;
    private final SkillMatchingService matchingService;

    public SkillMatchingController(
            CandidateService candidateService,
            JobService jobService,
            SkillMatchingService matchingService) {

        this.candidateService = candidateService;
        this.jobService = jobService;
        this.matchingService = matchingService;
    }

    @GetMapping("/{candidateId}/{jobId}")
    public String calculateMatch(
            @PathVariable Long candidateId,
            @PathVariable Long jobId) {

        Candidate candidate = candidateService.getCandidateById(candidateId);
        Job job = jobService.getJobById(jobId);

        if (candidate == null || job == null) {
            return "Candidate or Job not found";
        }

        double percentage = matchingService.calculateMatch(
                candidate.getSkills(),
                job.getRequiredSkills());

        return "Skill Match: " + percentage + "%";
    }
}