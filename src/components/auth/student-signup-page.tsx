import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Eye,
  EyeOff,
  GraduationCap,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import campusCollaboration from "@/assets/campusloop-campus-collaboration.jpg";
import { createStudentOnboardingDraft, saveStudentOnboardingDraft } from "@/lib/student-onboarding";
import { isCampusEmail } from "@/lib/campus-email";

type SignupValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  studentConfirmation: boolean;
};

type SignupField = keyof SignupValues;
type SignupErrors = Partial<Record<SignupField, string>>;

const initialValues: SignupValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  studentConfirmation: false,
};

function validateSignup(values: SignupValues): SignupErrors {
  const errors: SignupErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Enter your full name.";
  }

  const email = values.email.trim();
  if (!isCampusEmail(email)) {
    errors.email = "Use an official university email ending in .edu or .ac.in.";
  }

  if (values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!values.studentConfirmation) {
    errors.studentConfirmation = "Confirm that you are a student to continue.";
  }

  return errors;
}

export function StudentSignupPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState("");

  const updateValue = <K extends SignupField>(field: K, value: SignupValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      if (field === "password") delete next.confirmPassword;
      return next;
    });
    setNotice("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateSignup(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setNotice("");
      return;
    }

    try {
      saveStudentOnboardingDraft(
        createStudentOnboardingDraft(values.fullName.trim(), values.email.trim()),
      );
    } catch (error) {
      console.error("Could not save the student onboarding draft in this browser tab.", error);
      setNotice(
        "We couldn't save your draft in this browser tab. Check your browser storage settings and try again.",
      );
      return;
    }

    void navigate({ to: "/onboarding" });
  };

  const passwordLength = values.password.length;
  const passwordStrength =
    passwordLength === 0
      ? ""
      : passwordLength < 8
        ? "short"
        : passwordLength < 12
          ? "ready"
          : "strong";

  return (
    <div className="signup-page">
      <header className="signup-header">
        <div className="signup-header__inner">
          <Link className="signup-brand" to="/" aria-label="CampusLoop home">
            campusloop<span>.</span>
          </Link>
          <Link className="signup-back" to="/">
            <ArrowLeft aria-hidden="true" />
            Back to CampusLoop
          </Link>
          <span className="signup-header__tag">Student sign-up</span>
        </div>
      </header>

      <main className="signup-main">
        <div className="signup-layout">
          <section className="signup-story" aria-labelledby="signup-story-title">
            <p className="signup-kicker">
              <span aria-hidden="true">✦</span>
              Your campus community starts here
            </p>
            <h1 id="signup-story-title">
              Your next chapter
              <span>begins here.</span>
            </h1>
            <p className="signup-story__intro">
              Create your student account to bring placement opportunities, real experiences, and
              campus connections a little closer.
            </p>

            <figure className="signup-photo">
              <img
                src={campusCollaboration}
                alt="Students sharing ideas around a laptop in a bright campus commons"
                width={1536}
                height={1024}
              />
              <figcaption>
                <span>Campus commons</span>
                Learning is better together
              </figcaption>
            </figure>

            <ul className="signup-benefits">
              <li>
                <span className="signup-benefits__icon signup-benefits__icon--sage">
                  <GraduationCap aria-hidden="true" />
                </span>
                <span>
                  <strong>Placement opportunities</strong>
                  <small>Keep the next step in view.</small>
                </span>
              </li>
              <li>
                <span className="signup-benefits__icon signup-benefits__icon--pink">
                  <BookOpenCheck aria-hidden="true" />
                </span>
                <span>
                  <strong>Stories from experience</strong>
                  <small>Learn from people who have been there.</small>
                </span>
              </li>
              <li>
                <span className="signup-benefits__icon signup-benefits__icon--blue">
                  <UsersRound aria-hidden="true" />
                </span>
                <span>
                  <strong>Your campus, connected</strong>
                  <small>Find peers, seniors, and alumni.</small>
                </span>
              </li>
            </ul>

            <p className="signup-campus-note">
              <GraduationCap aria-hidden="true" />
              Made for the people behind every placement journey
            </p>
          </section>

          <section className="signup-card" aria-labelledby="signup-card-title">
            <div className="signup-card__heading">
              <span className="signup-card__eyebrow">A place in your campus loop</span>
              <h2 id="signup-card-title">Create your CampusLoop account</h2>
              <p>Start with your name and university email. You can shape your profile next.</p>
              <p className="signup-demo-disclaimer">
                Demo flow: your profile draft stays in this browser tab. Account creation is not
                connected.
              </p>
            </div>

            <form aria-label="Student account sign-up form" noValidate onSubmit={handleSubmit}>
              <div className="signup-field">
                <label htmlFor="signup-full-name">Full name</label>
                <Input
                  autoComplete="name"
                  className="signup-input"
                  id="signup-full-name"
                  name="fullName"
                  onChange={(event) => updateValue("fullName", event.target.value)}
                  placeholder="e.g. Asha Sharma"
                  required
                  aria-describedby={errors.fullName ? "signup-full-name-error" : undefined}
                  aria-invalid={Boolean(errors.fullName)}
                  value={values.fullName}
                />
                {errors.fullName ? (
                  <p className="signup-field__error" id="signup-full-name-error" role="alert">
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div className="signup-field">
                <label htmlFor="signup-email">College email (.edu / .ac.in)</label>
                <Input
                  autoComplete="email"
                  className="signup-input"
                  id="signup-email"
                  name="email"
                  onChange={(event) => updateValue("email", event.target.value)}
                  placeholder="you@college.ac.in"
                  required
                  type="email"
                  aria-describedby={
                    errors.email ? "signup-email-hint signup-email-error" : "signup-email-hint"
                  }
                  aria-invalid={Boolean(errors.email)}
                  value={values.email}
                />
                <p className="signup-field__hint" id="signup-email-hint">
                  Use your official university email address.
                </p>
                {errors.email ? (
                  <p className="signup-field__error" id="signup-email-error" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="signup-field">
                <label htmlFor="signup-password">Password</label>
                <div className="signup-password">
                  <Input
                    autoComplete="new-password"
                    className="signup-input"
                    id="signup-password"
                    name="password"
                    onChange={(event) => updateValue("password", event.target.value)}
                    placeholder="At least 8 characters"
                    required
                    type={showPassword ? "text" : "password"}
                    aria-describedby={
                      errors.password
                        ? "signup-password-meter signup-password-error"
                        : "signup-password-meter"
                    }
                    aria-invalid={Boolean(errors.password)}
                    value={values.password}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="signup-password__toggle"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                  </button>
                </div>
                <div
                  className={`signup-password-meter signup-password-meter--${passwordStrength}`}
                  id="signup-password-meter"
                >
                  <span aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <small>{passwordLength >= 8 ? "Minimum met" : "Minimum 8 characters"}</small>
                </div>
                {errors.password ? (
                  <p className="signup-field__error" id="signup-password-error" role="alert">
                    {errors.password}
                  </p>
                ) : null}
              </div>

              <div className="signup-field">
                <label htmlFor="signup-confirm-password">Confirm password</label>
                <div className="signup-password">
                  <Input
                    autoComplete="new-password"
                    className="signup-input"
                    id="signup-confirm-password"
                    name="confirmPassword"
                    onChange={(event) => updateValue("confirmPassword", event.target.value)}
                    placeholder="Enter your password again"
                    required
                    type={showConfirmPassword ? "text" : "password"}
                    aria-describedby={
                      errors.confirmPassword ? "signup-confirm-password-error" : undefined
                    }
                    aria-invalid={Boolean(errors.confirmPassword)}
                    value={values.confirmPassword}
                  />
                  <button
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmation password"
                        : "Show confirmation password"
                    }
                    className="signup-password__toggle"
                    onClick={() => setShowConfirmPassword((visible) => !visible)}
                    type="button"
                  >
                    {showConfirmPassword ? (
                      <EyeOff aria-hidden="true" />
                    ) : (
                      <Eye aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword ? (
                  <p
                    className="signup-field__error"
                    id="signup-confirm-password-error"
                    role="alert"
                  >
                    {errors.confirmPassword}
                  </p>
                ) : null}
              </div>

              <div className="signup-consent">
                <input
                  checked={values.studentConfirmation}
                  id="signup-student-confirmation"
                  name="studentConfirmation"
                  onChange={(event) => updateValue("studentConfirmation", event.target.checked)}
                  type="checkbox"
                  aria-describedby={
                    errors.studentConfirmation ? "signup-confirmation-error" : undefined
                  }
                  aria-invalid={Boolean(errors.studentConfirmation)}
                />
                <label htmlFor="signup-student-confirmation">
                  I confirm that I’m a student and want to continue to profile setup.
                </label>
              </div>
              {errors.studentConfirmation ? (
                <p
                  className="signup-field__error signup-consent__error"
                  id="signup-confirmation-error"
                  role="alert"
                >
                  {errors.studentConfirmation}
                </p>
              ) : null}

              <Button
                className="campus-button campus-button--ink signup-submit"
                size="lg"
                type="submit"
              >
                Continue to academic details <ArrowRight aria-hidden="true" />
              </Button>

              {notice ? (
                <p className="signup-notice" role="status">
                  {notice}
                </p>
              ) : null}
            </form>

            <div className="signup-login-note">
              <span>Already a CampusLoop member?</span>
              <Link to="/login">Log in to your campus loop</Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="signup-footer">
        <div className="signup-footer__inner">
          <p>
            <span aria-hidden="true">●</span>
            One campus. Many paths. A little more support along the way.
          </p>
          <Link to="/">
            Back to CampusLoop <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
