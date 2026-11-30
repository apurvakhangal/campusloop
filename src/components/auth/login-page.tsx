import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import campusCollaboration from "@/assets/campusloop-campus-collaboration.jpg";
import { isCampusEmail } from "@/lib/campus-email";

export function StudentLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};

    if (!isCampusEmail(email)) {
      nextErrors.email = "Enter a valid .edu or .ac.in university email.";
    }
    if (!password) {
      nextErrors.password = "Enter your password.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    void navigate({ to: "/student/dashboard" });
  };

  return (
    <div className="signup-page auth-page">
      <header className="signup-header">
        <div className="signup-header__inner">
          <Link className="signup-brand" to="/" aria-label="CampusLoop home">
            campusloop<span>.</span>
          </Link>
          <span className="signup-header__tag">Student portal</span>
          <Link className="signup-back" to="/">
            Back to CampusLoop home <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="signup-main">
        <div className="auth-layout">
          <section className="auth-story" aria-labelledby="login-story-title">
            <p className="signup-kicker">Your campus placement journey</p>
            <h1 id="login-story-title">
              Welcome <span>back.</span>
            </h1>
            <p className="signup-story__intro">
              Continue to your student workspace preview to explore applications, mentorship, and
              interview preparation.
            </p>
            <figure className="signup-photo auth-story__photo">
              <img
                src={campusCollaboration}
                alt="Students sharing placement advice around a laptop"
                width={1536}
                height={1024}
              />
              <figcaption>
                <span>Find your people</span>
                Your next step is easier together
              </figcaption>
            </figure>
            <div className="auth-story__note">
              <span aria-hidden="true">✦</span>
              <p>
                Preview access does not verify your credentials. Real sign-in will be available when
                authentication is connected.
              </p>
            </div>
          </section>

          <section className="signup-card auth-card" aria-labelledby="login-title">
            <div className="signup-card__heading">
              <span className="signup-card__eyebrow">
                <LockKeyhole aria-hidden="true" /> Student access
              </span>
              <h2 id="login-title">Log in to CampusLoop</h2>
              <p>Enter your campus email and password to open the student dashboard preview.</p>
            </div>

            <form aria-label="Student login form" noValidate onSubmit={handleSubmit}>
              <div className="signup-field">
                <label htmlFor="login-email">College email</label>
                <Input
                  autoComplete="username"
                  className="signup-input"
                  id="login-email"
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setErrors((current) => {
                      const next = { ...current };
                      delete next.email;
                      return next;
                    });
                  }}
                  placeholder="you@college.ac.in"
                  type="email"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "login-email-error" : undefined}
                />
                {errors.email ? (
                  <p className="signup-field__error" id="login-email-error" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="signup-field">
                <div className="auth-field-heading">
                  <label htmlFor="login-password">Campus password</label>
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>
                <div className="signup-password">
                  <Input
                    autoComplete="current-password"
                    className="signup-input"
                    id="login-password"
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setErrors((current) => {
                        const next = { ...current };
                        delete next.password;
                        return next;
                      });
                    }}
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "login-password-error" : undefined}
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
                {errors.password ? (
                  <p className="signup-field__error" id="login-password-error" role="alert">
                    {errors.password}
                  </p>
                ) : null}
              </div>

              <Button
                className="campus-button campus-button--ink signup-submit"
                size="lg"
                type="submit"
              >
                Enter student dashboard preview <ArrowRight aria-hidden="true" />
              </Button>

              <p className="signup-field__hint">
                Preview only — your email and password are not verified or stored.
              </p>
            </form>

            <div className="signup-login-note">
              <span>First time here?</span>
              <Link to="/signup">Create a student profile</Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="signup-footer">
        <div className="signup-footer__inner">
          <p>CampusLoop sign-in is a UI preview until an authentication service is connected.</p>
          <Link to="/">
            <ArrowLeft aria-hidden="true" /> Back to CampusLoop
          </Link>
        </div>
      </footer>
    </div>
  );
}
