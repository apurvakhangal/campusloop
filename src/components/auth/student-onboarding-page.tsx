import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  GraduationCap,
  LockKeyhole,
  Plus,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import campusCollaboration from "@/assets/campusloop-campus-collaboration.jpg";
import {
  createStudentOnboardingDraft,
  readStudentOnboardingDraft,
  saveStudentOnboardingDraft,
  studentCareerTracks,
  studentCompanyEcosystems,
  studentPreparationFocus,
  studentTargetTiers,
  studentTechnicalSkills,
  studentWorkModes,
  type StudentOnboardingDraft,
  type StudentOnboardingStep,
} from "@/lib/student-onboarding";

const stepLabels = [
  "Academic Details",
  "Career Interests",
  "Skills & Preferences",
  "Profile Review",
];
type OnboardingErrors = Partial<
  Record<
    | "university"
    | "degree"
    | "branch"
    | "graduationYear"
    | "cgpa"
    | "careerTracks"
    | "targetTier"
    | "skills"
    | "workMode",
    string
  >
>;

const sectionContent: Record<1 | 2 | 3, { kicker: string; title: ReactNode; copy: string }> = {
  1: {
    kicker: "Step 01 · Foundation",
    title: (
      <>
        First, tell us about your <em>campus life.</em>
      </>
    ),
    copy: "Your academic details help keep your profile relevant to your campus and placement journey.",
  },
  2: {
    kicker: "Step 02 · Direction",
    title: (
      <>
        What are you looking to <em>explore?</em>
      </>
    ),
    copy: "Choose the career tracks that interest you. You can update these preferences whenever your plans change.",
  },
  3: {
    kicker: "Step 03 · Capabilities & fit",
    title: (
      <>
        What do you <em>bring</em> to the table?
      </>
    ),
    copy: "Share the skills, work preferences, and preparation areas that describe what you want from your next move.",
  },
};

function toggleListValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function OnboardingProgress({
  step,
  onStepChange,
}: {
  step: StudentOnboardingStep;
  onStepChange: (step: StudentOnboardingStep) => void;
}) {
  return (
    <nav aria-label="Onboarding progress" className="onboarding-progress">
      {stepLabels.map((label, index) => {
        const itemStep = (index + 1) as StudentOnboardingStep;
        const completed = step > itemStep;
        const current = step === itemStep;
        return (
          <button
            aria-current={current ? "step" : undefined}
            aria-label={`Step ${index + 1}: ${label}${completed ? ", completed" : current ? ", current" : ""}`}
            className={`onboarding-progress__item${completed ? " is-complete" : ""}${current ? " is-current" : ""}`}
            disabled={itemStep > step}
            key={label}
            onClick={() => onStepChange(itemStep)}
            type="button"
          >
            <span className="onboarding-progress__number">
              {completed ? <Check aria-hidden="true" /> : `0${index + 1}`}
            </span>
            <span className="onboarding-progress__label">
              <small>
                Step 0{index + 1}
                {current ? " · Current" : completed ? " · Done" : ""}
              </small>
              <strong>{label}</strong>
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function PreferenceCard({
  active,
  className = "",
  detail,
  label,
  onClick,
}: {
  active: boolean;
  className?: string;
  detail: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={active}
      className={`onboarding-choice ${className}${active ? " is-selected" : ""}`}
      onClick={onClick}
      type="button"
    >
      <span className="onboarding-choice__check" aria-hidden="true">
        {active ? <Check /> : <Plus />}
      </span>
      <strong>{label}</strong>
      <small>{detail}</small>
    </button>
  );
}

function ReviewSection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <section className="onboarding-review-section">
      <div className="onboarding-review-section__heading">
        <h3>{title}</h3>
        <button onClick={onEdit} type="button">
          Edit
        </button>
      </div>
      {children}
    </section>
  );
}

function ProfileReview({
  draft,
  onEdit,
  onToggleDiscoverable,
}: {
  draft: StudentOnboardingDraft;
  onEdit: (step: StudentOnboardingStep) => void;
  onToggleDiscoverable: () => void;
}) {
  return (
    <div className="onboarding-review">
      <div className="onboarding-review__heading">
        <div>
          <h2>Profile summary</h2>
          <p>Review your details. You can change them before you finish.</p>
        </div>
        <span className="onboarding-status">
          <CheckCircle2 aria-hidden="true" /> Draft saved in this tab
        </span>
      </div>
      <ReviewSection title="Academic details" onEdit={() => onEdit(1)}>
        <dl className="onboarding-review__grid">
          <div>
            <dt>Full name</dt>
            <dd>{draft.fullName}</dd>
          </div>
          <div>
            <dt>University</dt>
            <dd>{draft.university}</dd>
          </div>
          <div>
            <dt>Degree & branch</dt>
            <dd>
              {draft.degree} · {draft.branch}
            </dd>
          </div>
          <div>
            <dt>Graduation year</dt>
            <dd>{draft.graduationYear}</dd>
          </div>
          <div>
            <dt>Current CGPA</dt>
            <dd>
              {draft.cgpa} / {draft.cgpaScale}
            </dd>
          </div>
          <div>
            <dt>College email</dt>
            <dd>{draft.email}</dd>
          </div>
        </dl>
      </ReviewSection>
      <ReviewSection title="Target career tracks" onEdit={() => onEdit(2)}>
        <div className="onboarding-chips">
          {draft.careerTracks.map((track) => (
            <span className="onboarding-chip onboarding-chip--pink" key={track}>
              {track}
            </span>
          ))}
          <span className="onboarding-chip">{draft.targetTier}</span>
        </div>
      </ReviewSection>
      <ReviewSection title="Skills & preferences" onEdit={() => onEdit(3)}>
        <div className="onboarding-chips">
          {draft.skills.map((skill) => (
            <span className="onboarding-chip" key={skill}>
              {skill}
            </span>
          ))}
          {draft.companyTypes.map((company) => (
            <span className="onboarding-chip onboarding-chip--sage" key={company}>
              {company}
            </span>
          ))}
          {draft.prepFocus.map((focus) => (
            <span className="onboarding-chip onboarding-chip--blue" key={focus}>
              {focus}
            </span>
          ))}
        </div>
        <p className="onboarding-review__detail">Work preference: {draft.workMode}</p>
      </ReviewSection>
      <label className="onboarding-discoverable">
        <input checked={draft.discoverable} onChange={onToggleDiscoverable} type="checkbox" />
        <span>
          <strong>Make my profile discoverable in this demo</strong>
          <small>
            This preference is stored only in this browser tab and is not shared with recruiters.
          </small>
        </span>
      </label>
    </div>
  );
}

export function StudentOnboardingPage() {
  const [draft, setDraft] = useState(() => createStudentOnboardingDraft("", ""));
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<OnboardingErrors>({});
  const [skillInput, setSkillInput] = useState("");
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      const savedDraft = readStudentOnboardingDraft();
      if (savedDraft) setDraft(savedDraft);
    } catch (error) {
      console.error("Could not read the student onboarding draft from this browser tab.", error);
      setStorageError(
        "We couldn't read your draft from this browser tab. Try starting again from sign-up.",
      );
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready || !draft.fullName || !draft.email) return;
    try {
      saveStudentOnboardingDraft(draft);
      setStorageError("");
    } catch (error) {
      console.error("Could not save the student onboarding draft in this browser tab.", error);
      setStorageError(
        "We couldn't save your draft. Check browser storage settings before continuing.",
      );
    }
  }, [draft, ready]);

  const updateDraft = <K extends keyof StudentOnboardingDraft>(
    key: K,
    value: StudentOnboardingDraft[K],
  ) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key as keyof OnboardingErrors];
      return next;
    });
  };

  const validateStep = (): OnboardingErrors => {
    const nextErrors: OnboardingErrors = {};
    if (draft.step === 1) {
      if (!draft.university.trim()) nextErrors.university = "Enter your college or university.";
      if (!draft.degree) nextErrors.degree = "Choose your degree programme.";
      if (!draft.branch) nextErrors.branch = "Enter your department or branch.";
      if (!draft.graduationYear)
        nextErrors.graduationYear = "Choose your expected graduation year.";
      const cgpa = Number(draft.cgpa);
      const scale = Number(draft.cgpaScale);
      if (!draft.cgpa || Number.isNaN(cgpa) || cgpa < 0 || cgpa > scale) {
        nextErrors.cgpa = `Enter a CGPA between 0 and ${draft.cgpaScale}.`;
      }
    } else if (draft.step === 2) {
      if (draft.careerTracks.length === 0) {
        nextErrors.careerTracks = "Choose at least one career track.";
      }
      if (!draft.targetTier) {
        nextErrors.targetTier = "Choose a target package tier.";
      }
    } else if (draft.step === 3) {
      if (draft.skills.length === 0) nextErrors.skills = "Choose or add at least one skill.";
      if (!draft.workMode) nextErrors.workMode = "Choose a work preference.";
    }
    return nextErrors;
  };

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateStep();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setDraft((current) => ({
      ...current,
      step: Math.min(5, current.step + 1) as StudentOnboardingStep,
    }));
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill || draft.skills.includes(skill)) return;
    updateDraft("skills", [...draft.skills, skill]);
    setSkillInput("");
  };

  const content = draft.step <= 3 ? sectionContent[draft.step as 1 | 2 | 3] : undefined;

  if (!ready) {
    return (
      <main className="onboarding-loading" aria-busy="true">
        Loading your onboarding draft…
      </main>
    );
  }

  if (!draft.fullName || !draft.email) {
    return (
      <div className="signup-page">
        <header className="signup-header">
          <div className="signup-header__inner">
            <Link className="signup-brand" to="/" aria-label="CampusLoop home">
              campusloop<span>.</span>
            </Link>
            <Link className="signup-back" to="/signup">
              <ArrowLeft aria-hidden="true" /> Start student sign-up
            </Link>
          </div>
        </header>
        <main className="onboarding-missing">
          <GraduationCap aria-hidden="true" />
          <h1>Let’s start with your student profile.</h1>
          <p>
            Complete the sign-up form first. Your onboarding draft is kept in this browser tab only.
          </p>
          {storageError ? (
            <p className="signup-field__error" role="alert">
              {storageError}
            </p>
          ) : null}
          <Button asChild className="campus-button campus-button--ink" size="lg">
            <Link to="/signup">
              Go to student sign-up <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </main>
      </div>
    );
  }

  if (draft.step === 5) {
    return (
      <div className="signup-page onboarding-success-page">
        <header className="signup-header">
          <div className="signup-header__inner">
            <Link className="signup-brand" to="/" aria-label="CampusLoop home">
              campusloop<span>.</span>
            </Link>
            <span className="signup-header__tag">Onboarding preview</span>
            <Link className="signup-back" to="/">
              <ArrowRight aria-hidden="true" /> Back to CampusLoop
            </Link>
          </div>
        </header>
        <main className="onboarding-success">
          <section className="onboarding-success__card" aria-labelledby="success-title">
            <span className="onboarding-success__badge">
              <CheckCircle2 aria-hidden="true" /> Profile setup preview complete
            </span>
            <h1 id="success-title">
              You’re officially <em>in the loop.</em>
            </h1>
            <p className="onboarding-success__intro">
              Thanks, {draft.fullName}. Your onboarding details are ready in this browser tab.
              Account creation and institutional verification are not connected yet, but you can
              explore the student workspace preview using this demo profile.
            </p>
            <div className="onboarding-success__profile">
              <span className="onboarding-success__avatar">
                <UserRound aria-hidden="true" />
              </span>
              <span>
                <strong>{draft.fullName}</strong>
                <small>
                  {draft.university} · Class of {draft.graduationYear}
                </small>
              </span>
              <span className="onboarding-demo-label">Demo profile</span>
            </div>
            <div className="onboarding-success__tiles">
              <article className="onboarding-success__tile onboarding-success__tile--sage">
                <strong>Academic profile</strong>
                <p>
                  {draft.degree} · {draft.branch}
                </p>
              </article>
              <article className="onboarding-success__tile onboarding-success__tile--pink">
                <strong>Career interests</strong>
                <p>
                  {draft.careerTracks.length} selected track
                  {draft.careerTracks.length === 1 ? "" : "s"}
                </p>
              </article>
              <article className="onboarding-success__tile onboarding-success__tile--blue">
                <strong>Skills shared</strong>
                <p>
                  {draft.skills.length} skill{draft.skills.length === 1 ? "" : "s"} in your demo
                  profile
                </p>
              </article>
              <article className="onboarding-success__tile onboarding-success__tile--yellow">
                <strong>Next step</strong>
                <p>Explore sample opportunities, preparation resources, and student tools.</p>
              </article>
            </div>
            <div className="onboarding-success__actions">
              <Button asChild className="campus-button campus-button--ink" size="lg">
                <Link to="/student/dashboard">
                  Open student dashboard <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <button
                className="onboarding-text-button"
                onClick={() => updateDraft("step", 4)}
                type="button"
              >
                Review profile
              </button>
            </div>
            <p className="onboarding-security-note">
              <LockKeyhole aria-hidden="true" /> No password or account credential is stored in this
              draft.
            </p>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="signup-page onboarding-page">
      <header className="onboarding-header">
        <Link className="signup-brand" to="/" aria-label="CampusLoop home">
          campusloop<span>.</span>
        </Link>
        <span className="onboarding-cohort">Student onboarding · Demo</span>
        <div className="onboarding-header__actions">
          <Link to="/" className="onboarding-header__link">
            Save & exit
          </Link>
          <span aria-label="Student profile" className="onboarding-header__avatar">
            <UserRound aria-hidden="true" />
          </span>
        </div>
      </header>

      <main className="onboarding-main">
        <OnboardingProgress
          step={draft.step}
          onStepChange={(step) => setDraft((current) => ({ ...current, step }))}
        />
        <div className="onboarding-layout">
          <aside className="onboarding-aside">
            {content ? (
              <>
                <p className="signup-kicker">{content.kicker}</p>
                <h1>{content.title}</h1>
                <p className="signup-story__intro">{content.copy}</p>
                <figure className="signup-photo onboarding-aside__photo">
                  <img
                    src={campusCollaboration}
                    alt="Students collaborating in a campus library"
                    width={1536}
                    height={1024}
                  />
                  <figcaption>
                    <span>Campus commons</span>Make your next move your own
                  </figcaption>
                </figure>
                <div className="onboarding-aside__tip">
                  <GraduationCap aria-hidden="true" />
                  <span>
                    <strong>Your profile, your pace</strong>
                    <small>These details are editable before you finish.</small>
                  </span>
                </div>
              </>
            ) : (
              <>
                <p className="signup-kicker">Step 04 · Almost there</p>
                <h1>
                  You’re almost in the <em>loop.</em>
                </h1>
                <p className="signup-story__intro">
                  Review your profile details before finishing this local onboarding preview.
                </p>
                <figure className="signup-photo onboarding-aside__photo">
                  <img
                    src={campusCollaboration}
                    alt="Students welcoming a classmate into their campus community"
                    width={1536}
                    height={1024}
                  />
                  <figcaption>
                    <span>Welcome to your campus loop</span>A little more support along the way
                  </figcaption>
                </figure>
                <p className="onboarding-demo-disclaimer">
                  No credentials are saved. Profile details stay in this browser tab.
                </p>
              </>
            )}
          </aside>

          <section className="onboarding-form-card">
            {storageError ? (
              <p className="signup-field__error" role="alert">
                {storageError}
              </p>
            ) : null}
            <form onSubmit={handleContinue}>
              {draft.step === 1 ? (
                <>
                  <div className="onboarding-form-heading">
                    <span className="onboarding-form-heading__icon onboarding-form-heading__icon--sage">
                      <GraduationCap aria-hidden="true" />
                    </span>
                    <div>
                      <h2>Academic credentials</h2>
                      <p>Tell us about your registered academic details.</p>
                    </div>
                    <span className="onboarding-status">Draft</span>
                  </div>
                  <div className="signup-field">
                    <label htmlFor="academic-name">Legal full name</label>
                    <Input
                      className="signup-input"
                      id="academic-name"
                      value={draft.fullName}
                      readOnly
                    />
                    <p className="signup-field__hint">
                      Carried over from the name you entered at sign-up.
                    </p>
                  </div>
                  <div className="signup-field">
                    <label htmlFor="academic-university">College or university name</label>
                    <Input
                      className="signup-input"
                      id="academic-university"
                      placeholder="e.g. Your university"
                      value={draft.university}
                      onChange={(event) => updateDraft("university", event.target.value)}
                    />
                    {errors.university ? (
                      <p className="signup-field__error" role="alert">
                        {errors.university}
                      </p>
                    ) : null}
                  </div>
                  <div className="onboarding-fields-two">
                    <div className="signup-field">
                      <label htmlFor="academic-degree">Degree programme</label>
                      <select
                        className="onboarding-select"
                        id="academic-degree"
                        value={draft.degree}
                        onChange={(event) => updateDraft("degree", event.target.value)}
                      >
                        <option value="">Select a degree</option>
                        <option>Bachelor of Technology (B.Tech)</option>
                        <option>Bachelor of Engineering (B.E.)</option>
                        <option>Bachelor of Science (B.Sc.)</option>
                        <option>Master of Technology (M.Tech)</option>
                        <option>Master of Science (M.Sc.)</option>
                        <option>Other undergraduate degree</option>
                        <option>Other postgraduate degree</option>
                      </select>
                      {errors.degree ? (
                        <p className="signup-field__error" role="alert">
                          {errors.degree}
                        </p>
                      ) : null}
                    </div>
                    <div className="signup-field">
                      <label htmlFor="academic-branch">Department / branch</label>
                      <Input
                        className="signup-input"
                        id="academic-branch"
                        placeholder="e.g. Computer Science"
                        value={draft.branch}
                        onChange={(event) => updateDraft("branch", event.target.value)}
                      />
                      {errors.branch ? (
                        <p className="signup-field__error" role="alert">
                          {errors.branch}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="signup-field">
                    <label htmlFor="academic-year">Expected graduation year</label>
                    <select
                      className="onboarding-select"
                      id="academic-year"
                      value={draft.graduationYear}
                      onChange={(event) => updateDraft("graduationYear", event.target.value)}
                    >
                      <option value="">Choose your class year</option>
                      {[2025, 2026, 2027, 2028, 2029, 2030].map((year) => (
                        <option key={year}>{year}</option>
                      ))}
                    </select>
                    {errors.graduationYear ? (
                      <p className="signup-field__error" role="alert">
                        {errors.graduationYear}
                      </p>
                    ) : null}
                  </div>
                  <div className="onboarding-cgpa">
                    <div className="signup-field">
                      <label htmlFor="academic-cgpa">Current cumulative GPA</label>
                      <Input
                        className="signup-input"
                        id="academic-cgpa"
                        inputMode="decimal"
                        placeholder="e.g. 8.4"
                        value={draft.cgpa}
                        onChange={(event) => updateDraft("cgpa", event.target.value)}
                      />
                      {errors.cgpa ? (
                        <p className="signup-field__error" role="alert">
                          {errors.cgpa}
                        </p>
                      ) : null}
                    </div>
                    <div className="signup-field">
                      <label htmlFor="academic-scale">GPA scale</label>
                      <select
                        className="onboarding-select"
                        id="academic-scale"
                        value={draft.cgpaScale}
                        onChange={(event) => updateDraft("cgpaScale", event.target.value)}
                      >
                        <option value="10">10-point scale</option>
                        <option value="4">4-point scale</option>
                        <option value="100">100-point scale</option>
                      </select>
                    </div>
                  </div>
                  <div className="signup-field">
                    <label htmlFor="academic-student-id">
                      Institutional roll / entry number{" "}
                      <span className="onboarding-optional">Optional</span>
                    </label>
                    <Input
                      className="signup-input"
                      id="academic-student-id"
                      placeholder="Add only if you want to include it"
                      value={draft.studentId}
                      onChange={(event) => updateDraft("studentId", event.target.value)}
                    />
                    <p className="signup-field__hint">
                      This local demo does not verify student IDs.
                    </p>
                  </div>
                </>
              ) : null}

              {draft.step === 2 ? (
                <>
                  <div className="onboarding-form-heading">
                    <span className="onboarding-form-heading__icon onboarding-form-heading__icon--blue">
                      02
                    </span>
                    <div>
                      <h2>Placement & role tracks</h2>
                      <p>Select the areas you’d like to explore.</p>
                    </div>
                    <span className="onboarding-selection-count">
                      Selected: {draft.careerTracks.length}
                    </span>
                  </div>
                  {errors.careerTracks ? (
                    <p className="signup-field__error" role="alert">
                      {errors.careerTracks}
                    </p>
                  ) : null}
                  <div className="onboarding-track-grid">
                    {studentCareerTracks.map((track) => (
                      <PreferenceCard
                        active={draft.careerTracks.includes(track.name)}
                        className={`onboarding-track onboarding-track--${track.tint}`}
                        detail={track.detail}
                        key={track.name}
                        label={track.name}
                        onClick={() =>
                          updateDraft(
                            "careerTracks",
                            toggleListValue(draft.careerTracks, track.name),
                          )
                        }
                      />
                    ))}
                  </div>
                  <fieldset
                    aria-describedby={
                      errors.targetTier ? "onboarding-target-tier-error" : undefined
                    }
                    aria-invalid={Boolean(errors.targetTier)}
                    className="onboarding-tier"
                  >
                    <legend>Primary target package tier</legend>
                    <p>
                      This preference helps tailor opportunities; it does not guarantee
                      compensation.
                    </p>
                    <div className="onboarding-tier__options">
                      {studentTargetTiers.map((tier) => (
                        <button
                          aria-pressed={draft.targetTier === tier}
                          className={`onboarding-tier__option${draft.targetTier === tier ? " is-selected" : ""}`}
                          key={tier}
                          onClick={() => updateDraft("targetTier", tier)}
                          type="button"
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                    {errors.targetTier ? (
                      <p
                        className="signup-field__error"
                        id="onboarding-target-tier-error"
                        role="alert"
                      >
                        {errors.targetTier}
                      </p>
                    ) : null}
                  </fieldset>
                </>
              ) : null}

              {draft.step === 3 ? (
                <>
                  <section className="onboarding-preference-section">
                    <div className="onboarding-preference-section__heading">
                      <span className="onboarding-form-heading__icon onboarding-form-heading__icon--sage">
                        1
                      </span>
                      <div>
                        <h2>Core technical stack & tools</h2>
                        <p>Choose skills you’ve practiced or want to highlight.</p>
                      </div>
                    </div>
                    {errors.skills ? (
                      <p className="signup-field__error" role="alert">
                        {errors.skills}
                      </p>
                    ) : null}
                    <div className="onboarding-skill-list">
                      {studentTechnicalSkills.map((skill) => (
                        <button
                          aria-pressed={draft.skills.includes(skill)}
                          className={`onboarding-skill${draft.skills.includes(skill) ? " is-selected" : ""}`}
                          key={skill}
                          onClick={() =>
                            updateDraft("skills", toggleListValue(draft.skills, skill))
                          }
                          type="button"
                        >
                          {draft.skills.includes(skill) ? (
                            <Check aria-hidden="true" />
                          ) : (
                            <Plus aria-hidden="true" />
                          )}
                          {skill}
                        </button>
                      ))}
                    </div>
                    <div className="onboarding-add-skill">
                      <Input
                        aria-label="Add another skill"
                        className="signup-input"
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
                    {draft.skills.some((skill) => !studentTechnicalSkills.includes(skill)) ? (
                      <div className="onboarding-chips">
                        {draft.skills
                          .filter((skill) => !studentTechnicalSkills.includes(skill))
                          .map((skill) => (
                            <button
                              className="onboarding-chip onboarding-chip--removable"
                              key={skill}
                              onClick={() =>
                                updateDraft(
                                  "skills",
                                  draft.skills.filter((item) => item !== skill),
                                )
                              }
                              type="button"
                            >
                              {skill} ×
                            </button>
                          ))}
                      </div>
                    ) : null}
                  </section>

                  <fieldset className="onboarding-preference-section">
                    <legend>Work mode & mobility preferences</legend>
                    {errors.workMode ? (
                      <p className="signup-field__error" role="alert">
                        {errors.workMode}
                      </p>
                    ) : null}
                    <div className="onboarding-workmode-grid">
                      {studentWorkModes.map((mode) => (
                        <PreferenceCard
                          active={draft.workMode === mode.name}
                          className="onboarding-workmode"
                          detail={mode.detail}
                          key={mode.name}
                          label={mode.name}
                          onClick={() => updateDraft("workMode", mode.name)}
                        />
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="onboarding-preference-section">
                    <legend>Target company ecosystems</legend>
                    <div className="onboarding-ecosystem-list">
                      {studentCompanyEcosystems.map((company) => (
                        <PreferenceCard
                          active={draft.companyTypes.includes(company.name)}
                          className="onboarding-ecosystem"
                          detail={company.detail}
                          key={company.name}
                          label={company.name}
                          onClick={() =>
                            updateDraft(
                              "companyTypes",
                              toggleListValue(draft.companyTypes, company.name),
                            )
                          }
                        />
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="onboarding-preference-section">
                    <legend>Placement season preparation focus</legend>
                    <div className="onboarding-skill-list">
                      {studentPreparationFocus.map((focus) => (
                        <button
                          aria-pressed={draft.prepFocus.includes(focus)}
                          className={`onboarding-skill onboarding-skill--soft${draft.prepFocus.includes(focus) ? " is-selected" : ""}`}
                          key={focus}
                          onClick={() =>
                            updateDraft("prepFocus", toggleListValue(draft.prepFocus, focus))
                          }
                          type="button"
                        >
                          {draft.prepFocus.includes(focus) ? (
                            <Check aria-hidden="true" />
                          ) : (
                            <Plus aria-hidden="true" />
                          )}
                          {focus}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </>
              ) : null}

              {draft.step === 4 ? (
                <ProfileReview
                  draft={draft}
                  onEdit={(step) => setDraft((current) => ({ ...current, step }))}
                  onToggleDiscoverable={() => updateDraft("discoverable", !draft.discoverable)}
                />
              ) : null}

              <div className="onboarding-form-actions">
                {draft.step > 1 ? (
                  <Button
                    className="campus-button campus-button--outline"
                    onClick={() =>
                      setDraft((current) => ({
                        ...current,
                        step: (current.step - 1) as StudentOnboardingStep,
                      }))
                    }
                    size="lg"
                    type="button"
                  >
                    <ArrowLeft aria-hidden="true" /> Previous
                  </Button>
                ) : (
                  <Link className="onboarding-back-signup" to="/signup">
                    <ArrowLeft aria-hidden="true" /> Back to sign-up
                  </Link>
                )}
                <span className="onboarding-form-actions__step">Step {draft.step} of 4</span>
                <Button className="campus-button campus-button--ink" size="lg" type="submit">
                  {draft.step === 4
                    ? "Finish setup preview"
                    : `Continue to ${stepLabels[draft.step]}`}
                  {draft.step === 4 ? (
                    <CheckCircle2 aria-hidden="true" />
                  ) : (
                    <ArrowRight aria-hidden="true" />
                  )}
                </Button>
              </div>
            </form>
          </section>
        </div>
        <p className="onboarding-storage-notice">
          <LockKeyhole aria-hidden="true" /> Demo only. Profile draft is stored in this browser tab;
          nothing is sent to a server.
        </p>
      </main>
    </div>
  );
}
