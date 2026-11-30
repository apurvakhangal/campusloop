import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, LockKeyhole, Plus, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentWorkspaceLayout,
} from "@/components/student/student-workspace-layout";
import {
  saveStudentOnboardingDraft,
  studentCareerTracks,
  studentCompanyEcosystems,
  studentPreparationFocus,
  studentTargetTiers,
  studentTechnicalSkills,
  studentWorkModes,
  type StudentOnboardingDraft,
} from "@/lib/student-onboarding";
import { useStudentOnboardingProfile } from "@/hooks/use-student-onboarding-profile";
import { isCampusEmail } from "@/lib/campus-email";

export function StudentProfilePage() {
  const savedProfile = useStudentOnboardingProfile();
  const [profile, setProfile] = useState<StudentOnboardingDraft>();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    if (savedProfile) setProfile(savedProfile);
  }, [savedProfile]);

  if (!profile) {
    return (
      <StudentWorkspaceLayout active="/student/profile">
        <StudentPageHeading
          eyebrow="Your profile"
          title="Let’s make this space yours."
          description="Your academic details and career preferences help keep the student workspace relevant."
        />
        <section className="student-panel student-empty-state">
          <LockKeyhole aria-hidden="true" />
          <h2>Start with your student profile.</h2>
          <p>Complete the sign-up and onboarding preview to add your academic details here.</p>
          <Button asChild className="campus-button campus-button--ink">
            <Link to="/signup">
              Create your student profile <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </StudentWorkspaceLayout>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile.fullName.trim() || !isCampusEmail(profile.email)) {
      setError("Enter your name and a valid university email ending in .edu or .ac.in.");
      setNotice("");
      return;
    }
    try {
      saveStudentOnboardingDraft(profile);
      setError("");
      setNotice("Your demo profile was saved in this browser tab.");
    } catch (saveError) {
      console.error("Unable to save the student profile in this browser tab.", saveError);
      setError(
        "Your browser could not save this profile. Check browser storage settings and try again.",
      );
      setNotice("");
    }
  };

  const updateProfile = <K extends keyof StudentOnboardingDraft>(
    field: K,
    value: StudentOnboardingDraft[K],
  ) => {
    setProfile((current) => (current ? { ...current, [field]: value } : current));
    setNotice("");
  };

  const toggleProfileSelection = (
    field: "careerTracks" | "skills" | "companyTypes" | "prepFocus",
    value: string,
  ) => {
    setProfile((current) => {
      if (!current) return current;
      const selectedValues = current[field];
      return {
        ...current,
        [field]: selectedValues.includes(value)
          ? selectedValues.filter((item) => item !== value)
          : [...selectedValues, value],
      };
    });
    setNotice("");
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill || profile?.skills.includes(skill)) return;
    updateProfile("skills", [...(profile?.skills ?? []), skill]);
    setSkillInput("");
  };

  return (
    <StudentWorkspaceLayout active="/student/profile">
      <StudentPageHeading
        eyebrow="A profile that grows with you"
        title="Your student profile."
        description="Keep your academic details and career preferences current. You can change direction whenever you need to."
      />
      <StudentDemoNotice>
        Profile details are stored only in this browser tab. They are not verified or shared with
        employers.
      </StudentDemoNotice>
      <form className="student-panel student-profile-form" onSubmit={handleSubmit} noValidate>
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Your details</p>
            <h2>Academic & contact information</h2>
          </div>
          <span className="student-profile-status">
            <CheckCircle2 aria-hidden="true" /> Preview profile
          </span>
        </div>
        <div className="student-form-grid">
          <div className="student-form-field">
            <label htmlFor="profile-name">Full name</label>
            <Input
              autoComplete="name"
              id="profile-name"
              onChange={(event) => {
                setProfile({ ...profile, fullName: event.target.value });
                setNotice("");
              }}
              value={profile.fullName}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-email">College email</label>
            <Input
              autoComplete="email"
              id="profile-email"
              onChange={(event) => {
                setProfile({ ...profile, email: event.target.value });
                setNotice("");
              }}
              type="email"
              value={profile.email}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-university">College or university</label>
            <Input
              id="profile-university"
              onChange={(event) => setProfile({ ...profile, university: event.target.value })}
              value={profile.university}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-degree">Degree programme</label>
            <Input
              id="profile-degree"
              onChange={(event) => setProfile({ ...profile, degree: event.target.value })}
              value={profile.degree}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-branch">Department / branch</label>
            <Input
              id="profile-branch"
              onChange={(event) => setProfile({ ...profile, branch: event.target.value })}
              value={profile.branch}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-graduation">Expected graduation year</label>
            <Input
              id="profile-graduation"
              inputMode="numeric"
              onChange={(event) => setProfile({ ...profile, graduationYear: event.target.value })}
              value={profile.graduationYear}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-cgpa">Current cumulative GPA</label>
            <Input
              id="profile-cgpa"
              inputMode="decimal"
              onChange={(event) => setProfile({ ...profile, cgpa: event.target.value })}
              value={profile.cgpa}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-cgpa-scale">GPA scale</label>
            <select
              id="profile-cgpa-scale"
              onChange={(event) => updateProfile("cgpaScale", event.target.value)}
              value={profile.cgpaScale}
            >
              <option value="10">10-point scale</option>
              <option value="4">4-point scale</option>
              <option value="100">100-point scale</option>
            </select>
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-student-id">Institutional roll / entry number (optional)</label>
            <Input
              id="profile-student-id"
              onChange={(event) => updateProfile("studentId", event.target.value)}
              value={profile.studentId}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="profile-work-mode">Preferred work arrangement</label>
            <select
              id="profile-work-mode"
              onChange={(event) => updateProfile("workMode", event.target.value)}
              value={profile.workMode}
            >
              <option value="">Choose a preference</option>
              {studentWorkModes.map((mode) => (
                <option key={mode.name}>{mode.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="student-profile-preferences">
          <p className="student-eyebrow">Career interests</p>
          <div className="student-chip-select-list">
            {studentCareerTracks.map((track) => {
              const selected = profile.careerTracks.includes(track.name);
              return (
                <button
                  aria-pressed={selected}
                  className={`student-chip-select${selected ? " is-selected" : ""}`}
                  key={track.name}
                  onClick={() => toggleProfileSelection("careerTracks", track.name)}
                  type="button"
                >
                  {selected ? <CheckCircle2 aria-hidden="true" /> : null}
                  {track.name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="student-profile-preferences">
          <label className="student-form-field" htmlFor="profile-target-tier">
            <span className="student-eyebrow">Target package tier</span>
            <select
              id="profile-target-tier"
              onChange={(event) => updateProfile("targetTier", event.target.value)}
              value={profile.targetTier}
            >
              <option value="">Choose a target tier</option>
              {studentTargetTiers.map((tier) => (
                <option key={tier}>{tier}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="student-profile-preferences">
          <p className="student-eyebrow">Skills & tools</p>
          <div className="student-chip-select-list">
            {studentTechnicalSkills.map((skill) => {
              const selected = profile.skills.includes(skill);
              return (
                <button
                  aria-pressed={selected}
                  className={`student-chip-select${selected ? " is-selected" : ""}`}
                  key={skill}
                  onClick={() => toggleProfileSelection("skills", skill)}
                  type="button"
                >
                  {selected ? <CheckCircle2 aria-hidden="true" /> : <Plus aria-hidden="true" />}
                  {skill}
                </button>
              );
            })}
            {profile.skills
              .filter((skill) => !studentTechnicalSkills.includes(skill))
              .map((skill) => (
                <button
                  aria-pressed="true"
                  className="student-chip-select is-selected"
                  key={skill}
                  onClick={() => toggleProfileSelection("skills", skill)}
                  type="button"
                >
                  <CheckCircle2 aria-hidden="true" />
                  {skill}
                </button>
              ))}
          </div>
          <div className="onboarding-add-skill">
            <Input
              aria-label="Add another skill"
              id="profile-add-skill"
              onChange={(event) => setSkillInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addSkill();
                }
              }}
              placeholder="Add another skill or tool"
              value={skillInput}
            />
            <Button
              className="campus-button campus-button--outline"
              onClick={addSkill}
              size="sm"
              type="button"
            >
              Add
            </Button>
          </div>
        </div>
        <div className="student-profile-preferences">
          <p className="student-eyebrow">Company ecosystems</p>
          <div className="student-chip-select-list">
            {studentCompanyEcosystems.map((company) => {
              const selected = profile.companyTypes.includes(company.name);
              return (
                <button
                  aria-pressed={selected}
                  className={`student-chip-select${selected ? " is-selected" : ""}`}
                  key={company.name}
                  onClick={() => toggleProfileSelection("companyTypes", company.name)}
                  type="button"
                >
                  {selected ? <CheckCircle2 aria-hidden="true" /> : <Plus aria-hidden="true" />}
                  {company.name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="student-profile-preferences">
          <p className="student-eyebrow">Preparation focus</p>
          <div className="student-chip-select-list">
            {studentPreparationFocus.map((focus) => {
              const selected = profile.prepFocus.includes(focus);
              return (
                <button
                  aria-pressed={selected}
                  className={`student-chip-select${selected ? " is-selected" : ""}`}
                  key={focus}
                  onClick={() => toggleProfileSelection("prepFocus", focus)}
                  type="button"
                >
                  {selected ? <CheckCircle2 aria-hidden="true" /> : <Plus aria-hidden="true" />}
                  {focus}
                </button>
              );
            })}
          </div>
        </div>
        <label className="onboarding-discoverable">
          <input
            checked={profile.discoverable}
            onChange={(event) => updateProfile("discoverable", event.target.checked)}
            type="checkbox"
          />
          <span>
            <strong>Make my profile discoverable in this demo</strong>
            <small>This preference is stored only in this browser tab.</small>
          </span>
        </label>
        {error ? (
          <p className="student-action-message is-error" role="alert">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p className="student-action-message is-success" role="status">
            {notice}
          </p>
        ) : null}
        <div className="student-form-actions">
          <span>
            <LockKeyhole aria-hidden="true" /> Tab-local demo profile
          </span>
          <Button className="campus-button campus-button--ink" size="lg" type="submit">
            Save profile <Save aria-hidden="true" />
          </Button>
        </div>
      </form>
    </StudentWorkspaceLayout>
  );
}
