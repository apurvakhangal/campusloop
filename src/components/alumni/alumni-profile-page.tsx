import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Save } from "lucide-react";

import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  StudentDemoNotice,
  StudentPageHeading,
} from "@/components/student/student-workspace-layout";
import { getAlumniProfileCompletion } from "@/lib/alumni-portal-data";
import { updateAlumniPortalState, useAlumniPortalState } from "@/lib/alumni-portal-state";

export function AlumniProfilePage() {
  const { state, persistenceWarning } = useAlumniPortalState();
  const [profile, setProfile] = useState(state.profile);
  const [focusAreas, setFocusAreas] = useState(state.profile.focusAreas.join(", "));
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const completion = getAlumniProfileCompletion({
    ...profile,
    focusAreas: focusAreas
      .split(",")
      .map((area) => area.trim())
      .filter(Boolean),
  });

  const updateProfile = <K extends keyof typeof profile>(field: K, value: (typeof profile)[K]) => {
    setProfile((current) => ({ ...current, [field]: value }));
    setNotice("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const updatedProfile = {
      ...profile,
      name: profile.name.trim(),
      designation: profile.designation.trim(),
      company: profile.company.trim(),
      department: profile.department.trim(),
      about: profile.about.trim(),
      focusAreas: focusAreas
        .split(",")
        .map((area) => area.trim())
        .filter(Boolean),
      linkedinUrl: profile.linkedinUrl.trim(),
    };

    if (
      !updatedProfile.name ||
      !updatedProfile.designation ||
      !updatedProfile.company ||
      !updatedProfile.department ||
      !/^\d{4}$/.test(updatedProfile.graduationYear)
    ) {
      setError("Enter your name, role, company, department, and a four-digit graduation year.");
      setNotice("");
      return;
    }

    if (
      updatedProfile.linkedinUrl &&
      !/^https:\/\/(www\.)?linkedin\.com\//i.test(updatedProfile.linkedinUrl)
    ) {
      setError("Enter a LinkedIn profile URL beginning with https://linkedin.com/.");
      setNotice("");
      return;
    }

    updateAlumniPortalState((current) => ({ ...current, profile: updatedProfile }));
    setProfile(updatedProfile);
    setFocusAreas(updatedProfile.focusAreas.join(", "));
    setError("");
    setNotice("Your Alumni profile was saved in this browser tab.");
  };

  return (
    <AlumniWorkspaceLayout active="profile">
      <StudentPageHeading
        eyebrow="Your experience, in your own words"
        title="My Alumni profile."
        description="Help students understand your path and the kinds of conversations you can support."
      />
      <StudentDemoNotice>
        Your profile is saved only in this browser tab. It is not verified or published to a
        directory.
      </StudentDemoNotice>
      {persistenceWarning ? (
        <p className="student-storage-warning" role="status">
          {persistenceWarning}
        </p>
      ) : null}
      <form className="student-panel student-profile-form" onSubmit={handleSubmit} noValidate>
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Profile completeness · {completion}%</p>
            <h2>Professional details</h2>
          </div>
          <span className="student-profile-status">
            <CheckCircle2 aria-hidden="true" /> Preview profile
          </span>
        </div>
        <div className="student-form-grid">
          <div className="student-form-field">
            <label htmlFor="alumni-profile-name">Full name</label>
            <Input
              autoComplete="name"
              id="alumni-profile-name"
              onChange={(event) => updateProfile("name", event.target.value)}
              value={profile.name}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-profile-role">Current designation</label>
            <Input
              id="alumni-profile-role"
              onChange={(event) => updateProfile("designation", event.target.value)}
              value={profile.designation}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-profile-company">Company</label>
            <Input
              autoComplete="organization"
              id="alumni-profile-company"
              onChange={(event) => updateProfile("company", event.target.value)}
              value={profile.company}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-profile-department">Department / branch</label>
            <Input
              id="alumni-profile-department"
              onChange={(event) => updateProfile("department", event.target.value)}
              value={profile.department}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-profile-year">Graduation year</label>
            <Input
              id="alumni-profile-year"
              inputMode="numeric"
              maxLength={4}
              onChange={(event) => updateProfile("graduationYear", event.target.value)}
              value={profile.graduationYear}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-profile-linkedin">LinkedIn profile (optional)</label>
            <Input
              autoComplete="url"
              id="alumni-profile-linkedin"
              onChange={(event) => updateProfile("linkedinUrl", event.target.value)}
              placeholder="https://linkedin.com/in/your-name"
              type="url"
              value={profile.linkedinUrl}
            />
          </div>
          <div className="student-form-field student-form-field--full">
            <label htmlFor="alumni-profile-about">A little about your journey</label>
            <textarea
              id="alumni-profile-about"
              onChange={(event) => updateProfile("about", event.target.value)}
              placeholder="Share the work you do and what you enjoy helping students think through."
              rows={4}
              value={profile.about}
            />
          </div>
          <div className="student-form-field student-form-field--full">
            <label htmlFor="alumni-profile-focus">Guidance areas</label>
            <Input
              id="alumni-profile-focus"
              onChange={(event) => setFocusAreas(event.target.value)}
              placeholder="Separate areas with commas"
              value={focusAreas}
            />
            <small>For example: system design, early career, portfolio reviews.</small>
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-profile-visibility">Profile visibility</label>
            <select
              id="alumni-profile-visibility"
              onChange={(event) => {
                if (event.target.value === "campus" || event.target.value === "public") {
                  updateProfile("visibility", event.target.value);
                }
              }}
              value={profile.visibility}
            >
              <option value="campus">CampusLoop students</option>
              <option value="public">Public preview</option>
            </select>
          </div>
        </div>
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
            <CheckCircle2 aria-hidden="true" /> Changes stay in your preview
          </span>
          <Button className="campus-button campus-button--ink" size="lg" type="submit">
            Save profile <Save aria-hidden="true" />
          </Button>
        </div>
      </form>
      <p className="alumni-back-link">
        <Link className="student-text-link" to="/alumni/dashboard">
          Back to overview <ArrowRight aria-hidden="true" />
        </Link>
      </p>
    </AlumniWorkspaceLayout>
  );
}
