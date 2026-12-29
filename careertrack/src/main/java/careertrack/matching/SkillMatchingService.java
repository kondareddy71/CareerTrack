package careertrack.matching;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class SkillMatchingService {

    public double calculateMatch(String candidateSkills,
                                 String requiredSkills) {

        if (candidateSkills == null || requiredSkills == null
                || requiredSkills.isBlank()) {
            return 0.0;
        }

        List<String> candidateList = Arrays.stream(candidateSkills.split(","))
                .map(String::trim)
                .map(String::toLowerCase)
                .collect(Collectors.toList());

        List<String> requiredList = Arrays.stream(requiredSkills.split(","))
                .map(String::trim)
                .map(String::toLowerCase)
                .filter(skill -> !skill.isEmpty())
                .distinct()
                .collect(Collectors.toList());

        long matchedSkills = requiredList.stream()
                .filter(candidateList::contains)
                .count();

        return Math.round((matchedSkills * 100.0) / requiredList.size()
                * 100.0) / 100.0;
    }
}