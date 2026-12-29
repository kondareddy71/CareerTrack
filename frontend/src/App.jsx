
import { useEffect, useState } from 'react';
import API from './api';
import './App.css';

function App() {
  // Application data
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [applications, setApplications] = useState([]);

  // Job form
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const [description, setDescription] = useState('');
  const [salary, setSalary] = useState('');

  // Candidate form
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [qualification, setQualification] = useState('');
  const [skills, setSkills] = useState('');

  // Selected candidate and skill matching
  const [selectedCandidateId, setSelectedCandidateId] = useState('');
  const [matchResults, setMatchResults] = useState({});
  const [loading, setLoading] = useState(false);

  // Load jobs
  const fetchJobs = async () => {
    try {
      const response = await API.get('/jobs');
      setJobs(response.data);
    } catch (error) {
      console.error('Jobs error:', error);
    }
  };

  // Load candidates
  const fetchCandidates = async () => {
    try {
      const response = await API.get('/candidates');
      setCandidates(response.data);
    } catch (error) {
      console.error('Candidates error:', error);
    }
  };

  // Load candidate applications
  const fetchApplications = async (candidateId) => {
    try {
      const response = await API.get(
        `/applications/candidate/${candidateId}`
      );
      setApplications(response.data);
    } catch (error) {
      console.error('Applications error:', error);
      setApplications([]);
    }
  };

  // Initial data loading
  useEffect(() => {
    fetchJobs();
    fetchCandidates();
  }, []);

  // Reload applications when candidate changes
  useEffect(() => {
    if (selectedCandidateId) {
      fetchApplications(selectedCandidateId);
    } else {
      setApplications([]);
    }
  }, [selectedCandidateId]);

  // Create a job
  const addJob = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post('/jobs', {
        title,
        company,
        location,
        requiredSkills,
        description,
        salary: Number(salary)
      });

      alert('Job added successfully!');

      setTitle('');
      setCompany('');
      setLocation('');
      setRequiredSkills('');
      setDescription('');
      setSalary('');

      await fetchJobs();
    } catch (error) {
      console.error('Add job error:', error);
      alert(error.response?.data || 'Failed to add job.');
    } finally {
      setLoading(false);
    }
  };

  // Register a candidate
  const registerCandidate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await API.post('/candidates', {
        fullName,
        email,
        qualification,
        skills
      });

      alert('Candidate registered successfully!');

      setFullName('');
      setEmail('');
      setQualification('');
      setSkills('');

      await fetchCandidates();

      if (response.data?.id) {
        setSelectedCandidateId(String(response.data.id));
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert(
        error.response?.data ||
        'Registration failed. Check the email or server.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Apply for a job
  const applyForJob = async (jobId) => {
    if (!selectedCandidateId) {
      alert('Please select your candidate profile first.');
      return;
    }

    try {
      await API.post(
        `/applications/apply?candidateId=${selectedCandidateId}&jobId=${jobId}`
      );

      alert('Application submitted successfully!');
      await fetchApplications(selectedCandidateId);
    } catch (error) {
      console.error('Application error:', error);
      alert(
        error.response?.data ||
        'Failed to apply for this job.'
      );
    }
  };

  // Calculate skill match
  const checkSkillMatch = async (jobId) => {
    if (!selectedCandidateId) {
      alert('Please select your candidate profile first.');
      return;
    }

    try {
      const response = await API.get(
        `/matching/${selectedCandidateId}/${jobId}`
      );

      setMatchResults(previous => ({
        ...previous,
        [jobId]: response.data
      }));
    } catch (error) {
      console.error('Skill matching error:', error);
      alert('Unable to calculate skill match.');
    }
  };

  const updateApplicationStatus = async (applicationId, status) => {
  try {
    await API.put(
      `/applications/${applicationId}/status?status=${status}`
    );

    alert('Application status updated successfully!');
    fetchApplications(selectedCandidateId);

  } catch (error) {
    console.error('Status update error:', error);
    alert('Failed to update application status.');
  }
};

  // Dashboard statistics
  const appliedCount = applications.filter(
    app => app.status === 'APPLIED'
  ).length;

  const shortlistedCount = applications.filter(
    app => app.status === 'SHORTLISTED'
  ).length;

  const rejectedCount = applications.filter(
    app => app.status === 'REJECTED'
  ).length;

  const selectedCount = applications.filter(
    app => app.status === 'SELECTED'
  ).length;

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2>CareerTrack</h2>

        <div className="nav-links">
          <a href="#dashboard">Dashboard</a>
          <a href="#jobs">Jobs</a>
          <a href="#profile">My Profile</a>
          <a href="#applications">Applications</a>
        </div>
      </nav>

      <main className="container" id="dashboard">

        {/* Welcome */}
        <section className="welcome">
          <h1>Welcome to CareerTrack!</h1>
          <p>Find your dream job and manage your career journey.</p>
        </section>

        {/* Dashboard statistics */}
        <section className="stats">

          <div className="card">
            <h3>Available Jobs</h3>
            <h2>{jobs.length}</h2>
          </div>

          <div className="card">
            <h3>Registered Candidates</h3>
            <h2>{candidates.length}</h2>
          </div>

          <div className="card">
            <h3>Total Applications</h3>
            <h2>{applications.length}</h2>
          </div>

        </section>

        {/* Job creation */}
        <section className="quick-actions">
          <h2>Add New Job</h2>

          <form onSubmit={addJob} className="job-form">

            <input
              placeholder="Job Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />

            <input
              placeholder="Company"
              value={company}
              onChange={e => setCompany(e.target.value)}
              required
            />

            <input
              placeholder="Location"
              value={location}
              onChange={e => setLocation(e.target.value)}
              required
            />

            <input
              placeholder="Required Skills (Java, SQL)"
              value={requiredSkills}
              onChange={e => setRequiredSkills(e.target.value)}
              required
            />

            <textarea
              placeholder="Job Description"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />

            <input
              type="number"
              min="0"
              placeholder="Annual Salary"
              value={salary}
              onChange={e => setSalary(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Add Job'}
            </button>

          </form>
        </section>

        {/* Candidate registration */}
        <section className="quick-actions" id="profile">
          <h2>Candidate Registration</h2>

          <form onSubmit={registerCandidate} className="job-form">

            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Qualification"
              value={qualification}
              onChange={e => setQualification(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Skills (Java, SQL, React)"
              value={skills}
              onChange={e => setSkills(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Registering...' : 'Register Candidate'}
            </button>

          </form>
        </section>

        {/* Available jobs */}
        <section id="jobs" className="quick-actions">
          <h2>Available Jobs</h2>

          <div className="job-form">
            <label htmlFor="candidateSelect">
              Select Your Candidate Profile
            </label>

            <select
              id="candidateSelect"
              value={selectedCandidateId}
              onChange={e => setSelectedCandidateId(e.target.value)}
            >
              <option value="">Select Candidate</option>

              {candidates.map(candidate => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.fullName} - {candidate.email}
                </option>
              ))}
            </select>
          </div>

          <div className="job-list">

            {jobs.length === 0 ? (
              <p>No jobs available currently.</p>
            ) : (
              jobs.map(job => (
                <div className="card" key={job.id}>

                  <h3>{job.title}</h3>
                  <p>Company: {job.company}</p>
                  <p>Location: {job.location}</p>
                  <p>Required Skills: {job.requiredSkills}</p>
                  <p>Description: {job.description}</p>
                  <p>Salary: ₹{job.salary}</p>

                  <div className="job-buttons">
                    <button onClick={() => applyForJob(job.id)}>
                      Apply Now
                    </button>

                    <button
                      onClick={() => checkSkillMatch(job.id)}
                    >
                      Check Skill Match
                    </button>
                  </div>

                  {matchResults[job.id] && (
                    <p className="match-result">
                      {matchResults[job.id]}
                    </p>
                  )}

                </div>
              ))
            )}

          </div>
        </section>

        {/* Application history */}
        <section id="applications" className="quick-actions">
          <h2>My Applications</h2>

          {applications.length === 0 ? (
            <p>You have not applied for any jobs yet.</p>
          ) : (
            <div className="application-list">

              {applications.map(application => (
                <div className="card" key={application.id}>

                  <h3>{application.job.title}</h3>

                  <p>Company: {application.job.company}</p>
                  <p>Location: {application.job.location}</p>
                  <p>Application ID: {application.id}</p>

                  <p>
                    Status: <strong>{application.status}</strong>
                  </p>

                  <select
  value={application.status}
  onChange={(e) =>
    updateApplicationStatus(application.id, e.target.value)
  }
>
  <option value="APPLIED">APPLIED</option>
  <option value="SHORTLISTED">SHORTLISTED</option>
  <option value="REJECTED">REJECTED</option>
  <option value="SELECTED">SELECTED</option>
</select>

                </div>
              ))}

            </div>
          )}
        </section>

        {/* Application status summary */}
        <section className="quick-actions">
          <h2>Application Summary</h2>

          <div className="stats">

            <div className="card">
              <h3>Applied</h3>
              <h2>{appliedCount}</h2>
            </div>

            <div className="card">
              <h3>Shortlisted</h3>
              <h2>{shortlistedCount}</h2>
            </div>

            <div className="card">
              <h3>Selected</h3>
              <h2>{selectedCount}</h2>
            </div>

          </div>

          <p className="status-note">
            Rejected applications: {rejectedCount}
          </p>
        </section>

      </main>
    </div>
  );
}

export default App;
