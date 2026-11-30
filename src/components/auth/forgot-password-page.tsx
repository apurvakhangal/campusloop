import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isCampusEmail } from "@/lib/campus-email";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isCampusEmail(email)) {
      setError("Enter a valid .edu or .ac.in university email.");
      setNotice("");
      return;
    }

    setError("");
    setNotice(
      "Password reset is not connected yet. No reset email has been sent; please try again when authentication is available.",
    );
  };

  return (
    <div className="signup-page auth-page auth-page--centered">
      <header className="signup-header">
        <div className="signup-header__inner">
          <Link className="signup-brand" to="/" aria-label="CampusLoop home">
            campusloop<span>.</span>
          </Link>
          <Link className="signup-back" to="/login">
            <ArrowLeft aria-hidden="true" /> Back to login
          </Link>
        </div>
      </header>

      <main className="auth-centered-main">
        <section
          className="signup-card auth-card auth-card--centered"
          aria-labelledby="reset-title"
        >
          <div className="signup-card__heading">
            <span className="signup-card__eyebrow">
              <Mail aria-hidden="true" /> Account access
            </span>
            <h1 id="reset-title">Forgot your password?</h1>
            <p>Enter your university email and we’ll help you get back to your campus loop.</p>
          </div>

          <form aria-label="Password reset form" noValidate onSubmit={handleSubmit}>
            <div className="signup-field">
              <label htmlFor="reset-email">College email</label>
              <Input
                autoComplete="email"
                className="signup-input"
                id="reset-email"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                  setNotice("");
                }}
                placeholder="you@college.ac.in"
                type="email"
                value={email}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "reset-email-error" : undefined}
              />
              {error ? (
                <p className="signup-field__error" id="reset-email-error" role="alert">
                  {error}
                </p>
              ) : null}
            </div>
            <Button
              className="campus-button campus-button--ink signup-submit"
              size="lg"
              type="submit"
            >
              Continue <ArrowRight aria-hidden="true" />
            </Button>
            {notice ? (
              <p className="signup-notice" role="status">
                {notice}
              </p>
            ) : null}
          </form>

          <div className="signup-login-note">
            <span>Remembered it?</span>
            <Link to="/login">Return to login</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
