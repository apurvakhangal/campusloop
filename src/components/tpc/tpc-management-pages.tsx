import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Megaphone,
  Plus,
  Search,
  ShieldCheck,
  UsersRound,
  X,
} from "lucide-react";

import { TpcWorkspaceLayout } from "@/components/tpc/tpc-workspace-layout";
import { Button } from "@/components/ui/button";
import {
  StudentDemoNotice,
  StudentPageHeading,
} from "@/components/student/student-workspace-layout";
import {
  formatTpcDate,
  getTpcCompanyInitials,
  getTpcOverviewMetrics,
  type TpcApplication,
  type TpcApplicationStatus,
  type TpcCompany,
  type TpcSectionId,
} from "@/lib/tpc-portal-data";
import {
  createTpcActivity,
  createTpcDemoId,
  updateTpcPortalState,
  useTpcPortalState,
} from "@/lib/tpc-portal-state";

const applicationStatuses: TpcApplicationStatus[] = [
  "applied",
  "assessment",
  "interview",
  "shortlisted",
  "offered",
  "not-selected",
];

const applicationStatusLabels: Record<TpcApplicationStatus, string> = {
  applied: "Application received",
  assessment: "Assessment",
  interview: "Interview",
  shortlisted: "Shortlisted",
  offered: "Offer",
  "not-selected": "Not selected",
};

function isApplicationStatus(value: string): value is TpcApplicationStatus {
  return applicationStatuses.includes(value as TpcApplicationStatus);
}

function TpcPageShell({
  active,
  title,
  description,
  persistenceWarning,
  children,
}: {
  active: TpcSectionId;
  title: string;
  description: string;
  persistenceWarning: string;
  children: ReactNode;
}) {
  return (
    <TpcWorkspaceLayout active={active}>
      <StudentPageHeading
        eyebrow="TPC workspace · Placement operations"
        title={`${title}.`}
        description={description}
      />
      <StudentDemoNotice>
        Preview data only · Changes are saved in this browser tab and do not contact students or
        recruiters.
      </StudentDemoNotice>
      {persistenceWarning ? (
        <p className="student-storage-warning" role="status">
          {persistenceWarning}
        </p>
      ) : null}
      {children}
    </TpcWorkspaceLayout>
  );
}

function TpcMessage({ children, error = false }: { children: string; error?: boolean }) {
  return (
    <p
      className={`student-action-message${error ? " is-error" : " is-success"}`}
      role={error ? "alert" : "status"}
    >
      {children}
    </p>
  );
}

type CompanyDraft = Omit<TpcCompany, "id">;

const blankCompanyDraft: CompanyDraft = {
  name: "",
  sector: "",
  recruiterName: "",
  email: "",
  phone: "",
  status: "prospective",
};

export function TpcCompaniesPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [draft, setDraft] = useState<CompanyDraft>(blankCompanyDraft);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const companies = useMemo(() => {
    const search = query.trim().toLowerCase();
    return state.companies.filter((company) =>
      `${company.name} ${company.sector} ${company.recruiterName} ${company.email}`
        .toLowerCase()
        .includes(search),
    );
  }, [query, state.companies]);

  const updateDraft = <K extends keyof CompanyDraft>(key: K, value: CompanyDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const openNewCompanyForm = () => {
    setDraft(blankCompanyDraft);
    setEditingId("");
    setFormOpen(true);
    setNotice("");
    setError("");
  };

  const editCompany = (company: TpcCompany) => {
    const { id, ...fields } = company;
    setDraft(fields);
    setEditingId(id);
    setFormOpen(true);
    setNotice("");
    setError("");
  };

  const saveCompany = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const companyName = draft.name.trim();
    const email = draft.email.trim();
    if (!companyName || !draft.sector.trim() || !draft.recruiterName.trim() || !email) {
      setError("Enter a company name, sector, recruiter contact, and email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid recruiter email address.");
      return;
    }
    if (
      state.companies.some(
        (company) =>
          company.id !== editingId &&
          company.name.trim().toLowerCase() === companyName.toLowerCase(),
      )
    ) {
      setError("A company with that name is already in the directory.");
      return;
    }

    if (editingId) {
      updateTpcPortalState((current) => ({
        ...current,
        companies: current.companies.map((company) =>
          company.id === editingId ? { ...company, ...draft, name: companyName, email } : company,
        ),
        activities: [
          createTpcActivity(
            "Company profile updated",
            `${companyName} recruiter details were updated.`,
          ),
          ...current.activities,
        ],
      }));
      setNotice(`${companyName} company details were updated.`);
    } else {
      const company: TpcCompany = {
        ...draft,
        id: createTpcDemoId("company"),
        name: companyName,
        email,
      };
      updateTpcPortalState((current) => ({
        ...current,
        companies: [company, ...current.companies],
        activities: [
          createTpcActivity(
            "Company added",
            `${companyName} was added to the placement directory.`,
          ),
          ...current.activities,
        ],
      }));
      setNotice(`${companyName} was added to the company directory.`);
    }
    setFormOpen(false);
    setEditingId("");
    setDraft(blankCompanyDraft);
    setError("");
  };

  const toggleCompanyStatus = (companyId: string) => {
    updateTpcPortalState((current) => {
      const company = current.companies.find((item) => item.id === companyId);
      if (!company) return current;
      const status = company.status === "participating" ? "prospective" : "participating";
      return {
        ...current,
        companies: current.companies.map((item) =>
          item.id === companyId ? { ...item, status } : item,
        ),
        activities: [
          createTpcActivity(
            status === "participating" ? "Company activated" : "Company participation paused",
            `${company.name} is now marked ${status}.`,
          ),
          ...current.activities,
        ],
      };
    });
  };

  return (
    <TpcPageShell
      active="companies"
      description="Keep company profiles and recruiter contacts ready for the placement cycle."
      persistenceWarning={persistenceWarning}
      title="Companies & recruiters"
    >
      <div className="tpc-page-toolbar">
        <label className="student-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Search companies</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search companies, sectors, or contacts"
            type="search"
            value={query}
          />
        </label>
        <span className="student-result-count">{companies.length} companies</span>
        <Button
          className="campus-button campus-button--ink"
          onClick={openNewCompanyForm}
          type="button"
        >
          Add company <Plus aria-hidden="true" />
        </Button>
      </div>

      {formOpen ? (
        <form className="student-panel tpc-form" onSubmit={saveCompany}>
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">
                {editingId ? "Update a partner" : "Grow the network"}
              </p>
              <h2>{editingId ? "Edit company profile" : "Add a company"}</h2>
            </div>
            <Building2 aria-hidden="true" />
          </div>
          <div className="student-form-grid">
            <div className="student-form-field">
              <label htmlFor="tpc-company-name">Company name</label>
              <input
                autoComplete="organization"
                id="tpc-company-name"
                onChange={(event) => updateDraft("name", event.target.value)}
                required
                value={draft.name}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-company-sector">Sector</label>
              <input
                id="tpc-company-sector"
                onChange={(event) => updateDraft("sector", event.target.value)}
                required
                value={draft.sector}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-company-contact">Recruiter contact</label>
              <input
                id="tpc-company-contact"
                onChange={(event) => updateDraft("recruiterName", event.target.value)}
                required
                value={draft.recruiterName}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-company-email">Recruiter email</label>
              <input
                autoComplete="email"
                id="tpc-company-email"
                onChange={(event) => updateDraft("email", event.target.value)}
                required
                type="email"
                value={draft.email}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-company-phone">Phone (optional)</label>
              <input
                autoComplete="tel"
                id="tpc-company-phone"
                onChange={(event) => updateDraft("phone", event.target.value)}
                value={draft.phone}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-company-status">Participation status</label>
              <select
                id="tpc-company-status"
                onChange={(event) => {
                  if (
                    event.target.value === "participating" ||
                    event.target.value === "prospective"
                  ) {
                    updateDraft("status", event.target.value);
                  }
                }}
                value={draft.status}
              >
                <option value="prospective">Prospective</option>
                <option value="participating">Participating</option>
              </select>
            </div>
          </div>
          {error ? <TpcMessage error>{error}</TpcMessage> : null}
          <div className="tpc-form-actions">
            <Button className="campus-button campus-button--ink" type="submit">
              {editingId ? "Save company" : "Add company"} <Check aria-hidden="true" />
            </Button>
            <Button
              className="campus-button campus-button--outline"
              onClick={() => setFormOpen(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : null}
      {notice ? <TpcMessage>{notice}</TpcMessage> : null}

      {companies.length ? (
        <div className="tpc-card-grid">
          {companies.map((company) => {
            const activeDrives = state.drives.filter(
              (drive) => drive.companyId === company.id && drive.status === "active",
            ).length;
            return (
              <article className="student-panel tpc-company-card" key={company.id}>
                <span className="tpc-company-mark">{getTpcCompanyInitials(company.name)}</span>
                <span className={`tpc-status-pill is-${company.status}`}>
                  {company.status === "participating" ? "Participating" : "Prospective"}
                </span>
                <p className="student-eyebrow">{company.sector}</p>
                <h2>{company.name}</h2>
                <p className="tpc-company-card__contact">
                  <strong>{company.recruiterName}</strong>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                  {company.phone ? <span>{company.phone}</span> : null}
                </p>
                <small>{activeDrives} active placement drives</small>
                <div className="tpc-card-actions">
                  <Button
                    className="campus-button campus-button--outline"
                    onClick={() => editCompany(company)}
                    type="button"
                    variant="outline"
                  >
                    Edit details
                  </Button>
                  <button
                    className="tpc-text-button"
                    onClick={() => toggleCompanyStatus(company.id)}
                    type="button"
                  >
                    {company.status === "participating" ? "Pause participation" : "Activate"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="student-panel student-empty-state">
          <Building2 aria-hidden="true" />
          <h2>No companies found.</h2>
          <p>Try a different search or add a new placement partner.</p>
        </div>
      )}
    </TpcPageShell>
  );
}

type DriveDraft = {
  companyId: string;
  role: string;
  description: string;
  deadline: string;
  eligibleStudentCount: string;
  minCgpa: string;
  eligibleBranches: string;
};

function defaultDriveDraft(): DriveDraft {
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 14);
  return {
    companyId: "",
    role: "",
    description: "",
    deadline: deadline.toISOString().slice(0, 10),
    eligibleStudentCount: "60",
    minCgpa: "7.0",
    eligibleBranches: "All branches",
  };
}

export function TpcDrivesPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [formOpen, setFormOpen] = useState(false);
  const [draft, setDraft] = useState<DriveDraft>(defaultDriveDraft);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const participatingCompanies = state.companies.filter(
    (company) => company.status === "participating",
  );
  const getDriveApplicants = (driveId: string) =>
    state.applications.filter((application) => application.driveId === driveId).length;

  const saveDrive = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const company = state.companies.find((item) => item.id === draft.companyId);
    const eligibleStudentCount = Number(draft.eligibleStudentCount);
    const minCgpa = Number(draft.minCgpa);
    if (!company || !draft.role.trim() || !draft.description.trim()) {
      setError("Choose a company and enter a role and short description.");
      return;
    }
    if (
      !draft.deadline ||
      !Number.isInteger(eligibleStudentCount) ||
      eligibleStudentCount < 1 ||
      !Number.isFinite(minCgpa) ||
      minCgpa < 0 ||
      minCgpa > 10
    ) {
      setError("Enter a future deadline, eligible-student count, and CGPA between 0 and 10.");
      return;
    }
    const id = createTpcDemoId("drive");
    updateTpcPortalState((current) => ({
      ...current,
      companies: current.companies.map((item) =>
        item.id === company.id ? { ...item, status: "participating" } : item,
      ),
      drives: [
        {
          id,
          opportunityId: id,
          companyId: company.id,
          company: company.name,
          role: draft.role.trim(),
          description: draft.description.trim(),
          deadline: draft.deadline,
          eligibleStudentCount,
          registeredApplicantCount: 0,
          minCgpa,
          eligibleBranches: draft.eligibleBranches
            .split(",")
            .map((branch) => branch.trim())
            .filter(Boolean),
          recruitmentStage: "Applications open",
          status: "active",
        },
        ...current.drives,
      ],
      activities: [
        createTpcActivity("New drive published", `${company.name} · ${draft.role.trim()}.`),
        ...current.activities,
      ],
    }));
    setDraft(defaultDriveDraft());
    setFormOpen(false);
    setError("");
    setNotice(`${company.name} · ${draft.role.trim()} is now open in this preview.`);
  };

  const updateDrive = (
    driveId: string,
    change: (drive: (typeof state.drives)[number]) => (typeof state.drives)[number],
    activityTitle: string,
    detail: string,
  ) => {
    updateTpcPortalState((current) => ({
      ...current,
      drives: current.drives.map((drive) => (drive.id === driveId ? change(drive) : drive)),
      activities: [createTpcActivity(activityTitle, detail), ...current.activities],
    }));
  };

  return (
    <TpcPageShell
      active="drives"
      description="Create placement drives, set eligibility and deadlines, and keep recruitment stages current."
      persistenceWarning={persistenceWarning}
      title="Placement drives"
    >
      <div className="tpc-page-toolbar">
        <span className="student-result-count">
          {state.drives.filter((drive) => drive.status === "active").length} active ·{" "}
          {state.drives.length} total
        </span>
        <Button
          className="campus-button campus-button--ink"
          onClick={() => {
            setDraft({ ...defaultDriveDraft(), companyId: participatingCompanies[0]?.id ?? "" });
            setFormOpen((open) => !open);
            setError("");
          }}
          type="button"
        >
          Create placement drive <Plus aria-hidden="true" />
        </Button>
      </div>
      {formOpen ? (
        <form className="student-panel tpc-form" onSubmit={saveDrive}>
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Set the details students need</p>
              <h2>New placement drive</h2>
            </div>
            <CalendarDays aria-hidden="true" />
          </div>
          <div className="student-form-grid">
            <div className="student-form-field">
              <label htmlFor="tpc-drive-company">Company</label>
              <select
                id="tpc-drive-company"
                onChange={(event) =>
                  setDraft((current) => ({ ...current, companyId: event.target.value }))
                }
                required
                value={draft.companyId}
              >
                <option value="">Select a company</option>
                {state.companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-drive-role">Job role</label>
              <input
                id="tpc-drive-role"
                onChange={(event) =>
                  setDraft((current) => ({ ...current, role: event.target.value }))
                }
                required
                value={draft.role}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-drive-deadline">Application deadline</label>
              <input
                id="tpc-drive-deadline"
                min={new Date().toISOString().slice(0, 10)}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, deadline: event.target.value }))
                }
                required
                type="date"
                value={draft.deadline}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-drive-eligible">Eligible student count</label>
              <input
                id="tpc-drive-eligible"
                min="1"
                onChange={(event) =>
                  setDraft((current) => ({ ...current, eligibleStudentCount: event.target.value }))
                }
                required
                type="number"
                value={draft.eligibleStudentCount}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-drive-cgpa">Minimum CGPA (out of 10)</label>
              <input
                id="tpc-drive-cgpa"
                max="10"
                min="0"
                onChange={(event) =>
                  setDraft((current) => ({ ...current, minCgpa: event.target.value }))
                }
                step="0.1"
                type="number"
                value={draft.minCgpa}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-drive-branches">Eligible branches</label>
              <input
                id="tpc-drive-branches"
                onChange={(event) =>
                  setDraft((current) => ({ ...current, eligibleBranches: event.target.value }))
                }
                value={draft.eligibleBranches}
              />
              <small>Separate branch names with commas.</small>
            </div>
            <div className="student-form-field student-form-field--full">
              <label htmlFor="tpc-drive-description">Role overview</label>
              <textarea
                id="tpc-drive-description"
                onChange={(event) =>
                  setDraft((current) => ({ ...current, description: event.target.value }))
                }
                required
                rows={3}
                value={draft.description}
              />
            </div>
          </div>
          {error ? <TpcMessage error>{error}</TpcMessage> : null}
          <Button className="campus-button campus-button--ink" type="submit">
            Publish drive <ArrowRight aria-hidden="true" />
          </Button>
        </form>
      ) : null}
      {notice ? <TpcMessage>{notice}</TpcMessage> : null}

      <div className="tpc-admin-list">
        {state.drives.map((drive) => (
          <article className="student-panel tpc-drive-admin-card" key={drive.id}>
            <div className="tpc-drive-admin-card__header">
              <span className="tpc-company-mark">{getTpcCompanyInitials(drive.company)}</span>
              <div>
                <p className="student-eyebrow">{drive.company}</p>
                <h2>{drive.role}</h2>
                <span className={`tpc-status-pill is-${drive.status}`}>
                  {drive.status === "active" ? "Open for applications" : "Closed"}
                </span>
              </div>
              <div className="tpc-drive-admin-card__applicants">
                <strong>{getDriveApplicants(drive.id)}</strong>
                <span>registered</span>
              </div>
            </div>
            <details className="tpc-drive-details">
              <summary>Drive details & eligibility</summary>
              <p>{drive.description}</p>
              <p>
                Deadline {formatTpcDate(drive.deadline)} · Minimum CGPA {drive.minCgpa} ·{" "}
                {drive.eligibleBranches.join(", ")}
              </p>
            </details>
            <div className="tpc-drive-admin-card__controls">
              <label>
                <span>Recruitment stage</span>
                <select
                  aria-label={`Recruitment stage for ${drive.company} ${drive.role}`}
                  onChange={(event) =>
                    updateDrive(
                      drive.id,
                      (current) => ({ ...current, recruitmentStage: event.target.value }),
                      "Recruitment stage updated",
                      `${drive.company} · ${event.target.value}.`,
                    )
                  }
                  value={drive.recruitmentStage}
                >
                  {[
                    "Applications open",
                    "Application review",
                    "Assessment",
                    "Interview",
                    "Offer process",
                    "Recruitment complete",
                  ].map((stage) => (
                    <option key={stage}>{stage}</option>
                  ))}
                </select>
              </label>
              <Button
                className="campus-button campus-button--outline"
                onClick={() =>
                  updateDrive(
                    drive.id,
                    (current) => ({
                      ...current,
                      status: current.status === "active" ? "closed" : "active",
                    }),
                    drive.status === "active" ? "Drive closed" : "Drive reopened",
                    `${drive.company} · ${drive.role}.`,
                  )
                }
                type="button"
                variant="outline"
              >
                {drive.status === "active" ? "Close applications" : "Reopen drive"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </TpcPageShell>
  );
}

export function TpcApplicationsPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [driveFilter, setDriveFilter] = useState("all");
  const [page, setPage] = useState(0);
  const pageSize = 12;
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return state.applications.filter((application) => {
      const drive = state.drives.find((item) => item.id === application.driveId);
      const matchesSearch =
        !search ||
        `${application.studentName} ${application.department} ${drive?.company ?? ""} ${drive?.role ?? ""}`
          .toLowerCase()
          .includes(search);
      return (
        matchesSearch &&
        (statusFilter === "all" || application.status === statusFilter) &&
        (driveFilter === "all" || application.driveId === driveFilter)
      );
    });
  }, [driveFilter, query, state.applications, state.drives, statusFilter]);
  const visibleApplications = filtered.slice(page * pageSize, (page + 1) * pageSize);

  const changeStatus = (applicationId: string, status: TpcApplicationStatus) => {
    updateTpcPortalState((current) => {
      const application = current.applications.find((item) => item.id === applicationId);
      if (!application || application.status === status) return current;
      const drive = current.drives.find((item) => item.id === application.driveId);
      return {
        ...current,
        applications: current.applications.map((item) =>
          item.id === applicationId ? { ...item, status } : item,
        ),
        activities: [
          createTpcActivity(
            status === "shortlisted" ? "Shortlist updated" : "Application status updated",
            `${application.studentName} · ${drive?.company ?? "Placement drive"} · ${applicationStatusLabels[status]}.`,
            status === "shortlisted" ? "pink" : "blue",
          ),
          ...current.activities,
        ],
      };
    });
  };

  return (
    <TpcPageShell
      active="applications"
      description="Search student registrations and keep each application’s recruitment status up to date."
      persistenceWarning={persistenceWarning}
      title="Student applications"
    >
      <div className="student-panel tpc-filter-panel">
        <label className="student-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Search student applications</span>
          <input
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
            placeholder="Search students, departments, or roles"
            type="search"
            value={query}
          />
        </label>
        <label className="student-filter-select">
          <span>Application status</span>
          <select
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(0);
            }}
            value={statusFilter}
          >
            <option value="all">All statuses</option>
            {applicationStatuses.map((status) => (
              <option key={status} value={status}>
                {applicationStatusLabels[status]}
              </option>
            ))}
          </select>
        </label>
        <label className="student-filter-select">
          <span>Placement drive</span>
          <select
            onChange={(event) => {
              setDriveFilter(event.target.value);
              setPage(0);
            }}
            value={driveFilter}
          >
            <option value="all">All drives</option>
            {state.drives.map((drive) => (
              <option key={drive.id} value={drive.id}>
                {drive.company} · {drive.role}
              </option>
            ))}
          </select>
        </label>
        <span className="student-result-count">
          {filtered.length} {filtered.length === 1 ? "application" : "applications"}
        </span>
      </div>
      <section aria-label="Application results" className="tpc-application-list">
        {visibleApplications.map((application) => {
          const drive = state.drives.find((item) => item.id === application.driveId);
          return (
            <article className="student-panel tpc-application-row" key={application.id}>
              <span className="student-avatar tpc-student-avatar">
                {getTpcCompanyInitials(application.studentName)}
              </span>
              <div className="tpc-application-row__student">
                <strong>{application.studentName}</strong>
                <small>
                  {application.department} · {application.year}
                </small>
              </div>
              <div className="tpc-application-row__drive">
                <strong>{drive?.role ?? "Drive unavailable"}</strong>
                <small>
                  {drive?.company ?? "Unknown company"} · CGPA {application.cgpa}
                </small>
              </div>
              <label className="tpc-application-row__status">
                <span className="sr-only">Update status for {application.studentName}</span>
                <select
                  aria-label={`Update status for ${application.studentName} ${application.id}`}
                  onChange={(event) => {
                    if (isApplicationStatus(event.target.value)) {
                      changeStatus(application.id, event.target.value);
                    }
                  }}
                  value={application.status}
                >
                  {applicationStatuses.map((status) => (
                    <option key={status} value={status}>
                      {applicationStatusLabels[status]}
                    </option>
                  ))}
                </select>
              </label>
            </article>
          );
        })}
        {!visibleApplications.length ? (
          <div className="student-panel student-empty-state">
            <UsersRound aria-hidden="true" />
            <h2>No applications match these filters.</h2>
            <p>Adjust your search or select another drive or status.</p>
          </div>
        ) : null}
      </section>
      {filtered.length > pageSize ? (
        <div className="tpc-pagination">
          <span>
            Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, filtered.length)} of{" "}
            {filtered.length}
          </span>
          <Button
            className="campus-button campus-button--outline"
            disabled={page === 0}
            onClick={() => setPage((current) => Math.max(0, current - 1))}
            type="button"
            variant="outline"
          >
            Previous
          </Button>
          <Button
            className="campus-button campus-button--outline"
            disabled={(page + 1) * pageSize >= filtered.length}
            onClick={() => setPage((current) => current + 1)}
            type="button"
            variant="outline"
          >
            Next
          </Button>
        </div>
      ) : null}
    </TpcPageShell>
  );
}

type RoundDraft = { driveId: string; name: string; scheduledOn: string };

function defaultRoundDraft(): RoundDraft {
  const scheduledOn = new Date();
  scheduledOn.setDate(scheduledOn.getDate() + 7);
  return { driveId: "", name: "", scheduledOn: scheduledOn.toISOString().slice(0, 10) };
}

export function TpcShortlistsPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [driveFilter, setDriveFilter] = useState("all");
  const [roundFormOpen, setRoundFormOpen] = useState(false);
  const [roundDraft, setRoundDraft] = useState<RoundDraft>(defaultRoundDraft);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const shortlisted = state.applications.filter(
    (application) =>
      application.status === "shortlisted" &&
      (driveFilter === "all" || application.driveId === driveFilter),
  );
  const activeDrives = state.drives.filter((drive) => drive.status === "active");

  const updateApplication = (application: TpcApplication, status: TpcApplicationStatus) => {
    updateTpcPortalState((current) => ({
      ...current,
      applications: current.applications.map((item) =>
        item.id === application.id ? { ...item, status } : item,
      ),
      activities: [
        createTpcActivity(
          "Shortlist updated",
          `${application.studentName} moved to ${applicationStatusLabels[status].toLowerCase()}.`,
          "pink",
        ),
        ...current.activities,
      ],
    }));
  };

  const addRound = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const drive = state.drives.find((item) => item.id === roundDraft.driveId);
    if (!drive || !roundDraft.name.trim() || !roundDraft.scheduledOn) {
      setError("Choose a drive, enter a round name, and select a date.");
      return;
    }
    updateTpcPortalState((current) => ({
      ...current,
      rounds: [
        {
          id: createTpcDemoId("round"),
          driveId: drive.id,
          name: roundDraft.name.trim(),
          scheduledOn: roundDraft.scheduledOn,
          status: "scheduled",
          resultsUpdated: false,
        },
        ...current.rounds,
      ],
      activities: [
        createTpcActivity(
          "Recruitment round scheduled",
          `${drive.company} · ${roundDraft.name.trim()}.`,
        ),
        ...current.activities,
      ],
    }));
    setRoundDraft(defaultRoundDraft());
    setRoundFormOpen(false);
    setNotice(`${roundDraft.name.trim()} was added to ${drive.company}'s recruitment plan.`);
    setError("");
  };

  const updateRound = (roundId: string, completed: boolean, updateResults: boolean) => {
    updateTpcPortalState((current) => ({
      ...current,
      rounds: current.rounds.map((round) =>
        round.id === roundId
          ? {
              ...round,
              status: completed ? "completed" : round.status,
              resultsUpdated: updateResults ? true : round.resultsUpdated,
            }
          : round,
      ),
      activities: [
        createTpcActivity(
          updateResults ? "Recruitment results updated" : "Interview round completed",
          "The placement-cell recruitment tracker was updated.",
          "blue",
        ),
        ...current.activities,
      ],
    }));
  };

  return (
    <TpcPageShell
      active="shortlists"
      description="Review students moving forward and coordinate the rounds that take them there."
      persistenceWarning={persistenceWarning}
      title="Shortlists & recruitment"
    >
      <div className="tpc-page-toolbar">
        <label className="student-filter-select">
          <span>Filter shortlists by drive</span>
          <select onChange={(event) => setDriveFilter(event.target.value)} value={driveFilter}>
            <option value="all">All drives</option>
            {state.drives.map((drive) => (
              <option key={drive.id} value={drive.id}>
                {drive.company} · {drive.role}
              </option>
            ))}
          </select>
        </label>
        <span className="student-result-count">{shortlisted.length} shortlisted</span>
        <Button
          className="campus-button campus-button--ink"
          onClick={() => {
            setRoundDraft({ ...defaultRoundDraft(), driveId: activeDrives[0]?.id ?? "" });
            setRoundFormOpen((open) => !open);
          }}
          type="button"
        >
          Add recruitment round <Plus aria-hidden="true" />
        </Button>
      </div>
      {roundFormOpen ? (
        <form className="student-panel tpc-form tpc-round-form" onSubmit={addRound}>
          <h2>Schedule a recruitment round</h2>
          <div className="student-form-grid">
            <div className="student-form-field">
              <label htmlFor="tpc-round-drive">Placement drive</label>
              <select
                id="tpc-round-drive"
                onChange={(event) =>
                  setRoundDraft((current) => ({ ...current, driveId: event.target.value }))
                }
                required
                value={roundDraft.driveId}
              >
                <option value="">Select a drive</option>
                {state.drives.map((drive) => (
                  <option key={drive.id} value={drive.id}>
                    {drive.company} · {drive.role}
                  </option>
                ))}
              </select>
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-round-name">Round name</label>
              <input
                id="tpc-round-name"
                onChange={(event) =>
                  setRoundDraft((current) => ({ ...current, name: event.target.value }))
                }
                required
                value={roundDraft.name}
              />
            </div>
            <div className="student-form-field">
              <label htmlFor="tpc-round-date">Scheduled date</label>
              <input
                id="tpc-round-date"
                min={new Date().toISOString().slice(0, 10)}
                onChange={(event) =>
                  setRoundDraft((current) => ({ ...current, scheduledOn: event.target.value }))
                }
                required
                type="date"
                value={roundDraft.scheduledOn}
              />
            </div>
          </div>
          {error ? <TpcMessage error>{error}</TpcMessage> : null}
          <Button className="campus-button campus-button--ink" type="submit">
            Save round <CalendarDays aria-hidden="true" />
          </Button>
        </form>
      ) : null}
      {notice ? <TpcMessage>{notice}</TpcMessage> : null}

      <div className="tpc-management-columns">
        <section aria-label="Shortlisted students" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Ready for the next conversation</p>
              <h2>Shortlisted students</h2>
            </div>
            <UsersRound aria-hidden="true" />
          </div>
          {shortlisted.length ? (
            <div className="tpc-shortlist-list">
              {shortlisted.map((application) => {
                const drive = state.drives.find((item) => item.id === application.driveId);
                return (
                  <article className="tpc-shortlist-row" key={application.id}>
                    <span className="student-avatar tpc-student-avatar">
                      {getTpcCompanyInitials(application.studentName)}
                    </span>
                    <span>
                      <strong>{application.studentName}</strong>
                      <small>
                        {drive?.company ?? "Placement drive"} · {application.department}
                      </small>
                    </span>
                    <button
                      className="tpc-text-button"
                      onClick={() => updateApplication(application, "interview")}
                      type="button"
                    >
                      Return to interview
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="student-empty-inline">
              <UsersRound aria-hidden="true" />
              <p>No students are shortlisted for this view yet.</p>
            </div>
          )}
        </section>
        <section aria-label="Recruitment rounds" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Keep every stage moving</p>
              <h2>Recruitment rounds</h2>
            </div>
            <CalendarDays aria-hidden="true" />
          </div>
          {state.rounds.length ? (
            <div className="tpc-round-list">
              {state.rounds.map((round) => {
                const drive = state.drives.find((item) => item.id === round.driveId);
                return (
                  <article className="tpc-round-card" key={round.id}>
                    <span className="tpc-round-card__date">{formatTpcDate(round.scheduledOn)}</span>
                    <div>
                      <strong>{round.name}</strong>
                      <small>
                        {drive?.company ?? "Drive unavailable"} · {drive?.role}
                      </small>
                      <span className={`tpc-status-pill is-${round.status}`}>
                        {round.status === "completed" ? "Completed" : "Scheduled"}
                      </span>
                    </div>
                    {round.status === "scheduled" ? (
                      <Button
                        className="campus-button campus-button--outline"
                        onClick={() => updateRound(round.id, true, false)}
                        type="button"
                        variant="outline"
                      >
                        Mark complete
                      </Button>
                    ) : round.resultsUpdated ? (
                      <span className="tpc-round-result">
                        <CheckCircle2 aria-hidden="true" /> Results updated
                      </span>
                    ) : (
                      <Button
                        className="campus-button campus-button--ink"
                        onClick={() => updateRound(round.id, true, true)}
                        type="button"
                      >
                        Update results
                      </Button>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="student-empty-inline">
              <CalendarDays aria-hidden="true" />
              <p>No recruitment rounds scheduled yet.</p>
            </div>
          )}
        </section>
      </div>
    </TpcPageShell>
  );
}

type AnnouncementDraft = {
  title: string;
  body: string;
  audience: string;
  status: "draft" | "published";
};

const blankAnnouncement: AnnouncementDraft = {
  title: "",
  body: "",
  audience: "All registered students",
  status: "draft",
};

export function TpcAnnouncementsPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [draft, setDraft] = useState<AnnouncementDraft>(blankAnnouncement);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const createAnnouncement = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.body.trim()) {
      setError("Add a clear title and message before saving this announcement.");
      return;
    }
    const published = draft.status === "published";
    updateTpcPortalState((current) => ({
      ...current,
      announcements: [
        {
          id: createTpcDemoId("announcement"),
          title: draft.title.trim(),
          body: draft.body.trim(),
          audience: draft.audience,
          status: draft.status,
          createdAt: new Date().toISOString(),
          publishedAt: published ? new Date().toISOString() : null,
        },
        ...current.announcements,
      ],
      activities: [
        createTpcActivity(
          published ? "Announcement published" : "Announcement draft saved",
          draft.title.trim(),
          published ? "blue" : "yellow",
        ),
        ...current.activities,
      ],
    }));
    setNotice(
      published
        ? "The announcement is published in this preview."
        : "The announcement was saved as a draft.",
    );
    setDraft(blankAnnouncement);
    setError("");
  };

  const publishDraft = (announcementId: string) => {
    updateTpcPortalState((current) => {
      const announcement = current.announcements.find((item) => item.id === announcementId);
      if (!announcement || announcement.status !== "draft") return current;
      return {
        ...current,
        announcements: current.announcements.map((item) =>
          item.id === announcementId
            ? { ...item, status: "published", publishedAt: new Date().toISOString() }
            : item,
        ),
        activities: [
          createTpcActivity("Announcement published", announcement.title, "blue"),
          ...current.activities,
        ],
      };
    });
    setNotice("The draft is now published in this preview.");
  };

  const removeDraft = (announcementId: string) => {
    updateTpcPortalState((current) => ({
      ...current,
      announcements: current.announcements.filter(
        (announcement) => announcement.id !== announcementId || announcement.status !== "draft",
      ),
    }));
    setNotice("The draft was removed.");
  };

  return (
    <TpcPageShell
      active="announcements"
      description="Prepare placement notices for the right student groups and publish them to the demo feed."
      persistenceWarning={persistenceWarning}
      title="Placement announcements"
    >
      <form className="student-panel tpc-form" onSubmit={createAnnouncement}>
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Share a clear next step</p>
            <h2>Write an announcement</h2>
          </div>
          <Megaphone aria-hidden="true" />
        </div>
        <div className="student-form-grid">
          <div className="student-form-field student-form-field--full">
            <label htmlFor="tpc-announcement-title">Announcement title</label>
            <input
              id="tpc-announcement-title"
              onChange={(event) =>
                setDraft((current) => ({ ...current, title: event.target.value }))
              }
              required
              value={draft.title}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="tpc-announcement-audience">Audience</label>
            <select
              id="tpc-announcement-audience"
              onChange={(event) =>
                setDraft((current) => ({ ...current, audience: event.target.value }))
              }
              value={draft.audience}
            >
              <option>All registered students</option>
              <option>Eligible students</option>
              <option>Final-year students</option>
              <option>Alumni and mentors</option>
            </select>
          </div>
          <div className="student-form-field">
            <label htmlFor="tpc-announcement-status">Save as</label>
            <select
              id="tpc-announcement-status"
              onChange={(event) => {
                const status = event.target.value;
                if (status === "draft" || status === "published") {
                  setDraft((current) => ({ ...current, status }));
                }
              }}
              value={draft.status}
            >
              <option value="draft">Draft</option>
              <option value="published">Publish now</option>
            </select>
          </div>
          <div className="student-form-field student-form-field--full">
            <label htmlFor="tpc-announcement-body">Message</label>
            <textarea
              id="tpc-announcement-body"
              onChange={(event) =>
                setDraft((current) => ({ ...current, body: event.target.value }))
              }
              required
              rows={4}
              value={draft.body}
            />
          </div>
        </div>
        {error ? <TpcMessage error>{error}</TpcMessage> : null}
        {notice ? <TpcMessage>{notice}</TpcMessage> : null}
        <Button className="campus-button campus-button--ink" type="submit">
          {draft.status === "published" ? "Publish announcement" : "Save draft"}{" "}
          <ArrowRight aria-hidden="true" />
        </Button>
      </form>
      <section aria-label="Saved announcements" className="tpc-admin-list">
        {state.announcements.map((announcement) => (
          <article className="student-panel tpc-announcement-card" key={announcement.id}>
            <div className="tpc-announcement-card__header">
              <span className={`tpc-status-pill is-${announcement.status}`}>
                {announcement.status === "published" ? "Published" : "Draft"}
              </span>
              <small>{announcement.audience}</small>
            </div>
            <h2>{announcement.title}</h2>
            <p>{announcement.body}</p>
            <small>
              {announcement.status === "published" && announcement.publishedAt
                ? `Published ${formatTpcDate(announcement.publishedAt)}`
                : `Draft saved ${formatTpcDate(announcement.createdAt)}`}
            </small>
            {announcement.status === "draft" ? (
              <div className="tpc-card-actions">
                <Button
                  className="campus-button campus-button--ink"
                  onClick={() => publishDraft(announcement.id)}
                  type="button"
                >
                  Publish now <Megaphone aria-hidden="true" />
                </Button>
                <button
                  className="tpc-text-button is-danger"
                  onClick={() => removeDraft(announcement.id)}
                  type="button"
                >
                  Delete draft
                </button>
              </div>
            ) : null}
          </article>
        ))}
      </section>
    </TpcPageShell>
  );
}

export function TpcExperienceVerificationPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [filter, setFilter] = useState("pending");
  const experiences = state.interviewExperiences.filter(
    (experience) => filter === "all" || experience.status === filter,
  );

  const decideExperience = (experienceId: string, status: "verified" | "rejected") => {
    updateTpcPortalState((current) => {
      const experience = current.interviewExperiences.find((item) => item.id === experienceId);
      if (!experience || experience.status !== "pending") return current;
      return {
        ...current,
        interviewExperiences: current.interviewExperiences.map((item) =>
          item.id === experienceId ? { ...item, status } : item,
        ),
        activities: [
          createTpcActivity(
            status === "verified"
              ? "Interview experience verified"
              : "Interview experience declined",
            `${experience.studentName} · ${experience.company}.`,
            status === "verified" ? "sage" : "yellow",
          ),
          ...current.activities,
        ],
      };
    });
  };

  return (
    <TpcPageShell
      active="experience-verification"
      description="Review student-submitted interview notes before they are shared with the CampusLoop community."
      persistenceWarning={persistenceWarning}
      title="Interview experience verification"
    >
      <div className="tpc-page-toolbar">
        <label className="student-filter-select">
          <span>Review status</span>
          <select onChange={(event) => setFilter(event.target.value)} value={filter}>
            <option value="pending">Awaiting review</option>
            <option value="verified">Verified</option>
            <option value="rejected">Declined</option>
            <option value="all">All submissions</option>
          </select>
        </label>
        <span className="student-result-count">{experiences.length} submissions</span>
      </div>
      {experiences.length ? (
        <div className="tpc-card-grid tpc-review-grid">
          {experiences.map((experience) => (
            <article className="student-panel tpc-review-card" key={experience.id}>
              <span className={`tpc-status-pill is-${experience.status}`}>{experience.status}</span>
              <p className="student-eyebrow">
                {experience.studentName} · {experience.submittedOn.slice(0, 10)}
              </p>
              <h2>{experience.company}</h2>
              <h3>{experience.role}</h3>
              <p>{experience.summary}</p>
              {experience.status === "pending" ? (
                <div className="tpc-card-actions">
                  <Button
                    className="campus-button campus-button--ink"
                    onClick={() => decideExperience(experience.id, "verified")}
                    type="button"
                  >
                    Verify <BadgeCheck aria-hidden="true" />
                  </Button>
                  <Button
                    className="campus-button campus-button--outline"
                    onClick={() => decideExperience(experience.id, "rejected")}
                    type="button"
                    variant="outline"
                  >
                    Decline <X aria-hidden="true" />
                  </Button>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div className="student-panel student-empty-state">
          <BadgeCheck aria-hidden="true" />
          <h2>No interview experiences in this view.</h2>
          <p>New student submissions will be added to the review queue.</p>
        </div>
      )}
    </TpcPageShell>
  );
}

export function TpcRecruiterFormsPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [filter, setFilter] = useState("pending");
  const forms = state.recruiterForms.filter((form) => filter === "all" || form.status === filter);

  const updateRecruiterForm = (formId: string, status: "approved" | "changes-requested") => {
    updateTpcPortalState((current) => {
      const form = current.recruiterForms.find((item) => item.id === formId);
      if (!form || form.status !== "pending") return current;
      return {
        ...current,
        recruiterForms: current.recruiterForms.map((item) =>
          item.id === formId ? { ...item, status } : item,
        ),
        companies: current.companies.map((company) =>
          status === "approved" && company.id === form.companyId
            ? { ...company, status: "participating" }
            : company,
        ),
        activities: [
          createTpcActivity(
            status === "approved" ? "Recruiter form approved" : "Recruiter form returned",
            `${form.company} · ${form.recruiterName}.`,
            status === "approved" ? "sage" : "yellow",
          ),
          ...current.activities,
        ],
      };
    });
  };

  return (
    <TpcPageShell
      active="recruiter-forms"
      description="Review recruiter-submitted information and confirm each company is ready to participate."
      persistenceWarning={persistenceWarning}
      title="Recruiter forms"
    >
      <div className="tpc-page-toolbar">
        <label className="student-filter-select">
          <span>Form status</span>
          <select onChange={(event) => setFilter(event.target.value)} value={filter}>
            <option value="pending">Awaiting review</option>
            <option value="approved">Approved</option>
            <option value="changes-requested">Changes requested</option>
            <option value="all">All forms</option>
          </select>
        </label>
        <span className="student-result-count">{forms.length} recruiter forms</span>
      </div>
      {forms.length ? (
        <div className="tpc-admin-list">
          {forms.map((form) => (
            <article className="student-panel tpc-recruiter-form" key={form.id}>
              <div className="tpc-recruiter-form__identity">
                <span className="tpc-company-mark">{getTpcCompanyInitials(form.company)}</span>
                <div>
                  <p className="student-eyebrow">{formatTpcDate(form.submittedOn)}</p>
                  <h2>{form.company}</h2>
                  <p>{form.recruiterName}</p>
                  <a href={`mailto:${form.email}`}>{form.email}</a>
                </div>
              </div>
              <span className={`tpc-status-pill is-${form.status}`}>{form.status}</span>
              {form.status === "pending" ? (
                <div className="tpc-card-actions">
                  <Button
                    className="campus-button campus-button--ink"
                    onClick={() => updateRecruiterForm(form.id, "approved")}
                    type="button"
                  >
                    Approve form <Check aria-hidden="true" />
                  </Button>
                  <Button
                    className="campus-button campus-button--outline"
                    onClick={() => updateRecruiterForm(form.id, "changes-requested")}
                    type="button"
                    variant="outline"
                  >
                    Request changes <FileText aria-hidden="true" />
                  </Button>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div className="student-panel student-empty-state">
          <FileText aria-hidden="true" />
          <h2>No recruiter forms in this view.</h2>
          <p>Submitted recruiter information will appear here for review.</p>
        </div>
      )}
    </TpcPageShell>
  );
}

export function TpcCompliancePage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notice, setNotice] = useState("");
  const completed = state.complianceItems.filter((item) => item.status === "complete").length;
  const progress = state.complianceItems.length
    ? Math.round((completed / state.complianceItems.length) * 100)
    : 0;

  const addChecklistItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !description.trim() || !dueDate) return;
    updateTpcPortalState((current) => ({
      ...current,
      complianceItems: [
        {
          id: createTpcDemoId("compliance"),
          title: title.trim(),
          description: description.trim(),
          dueDate,
          status: "pending",
        },
        ...current.complianceItems,
      ],
      activities: [
        createTpcActivity("Compliance checklist updated", title.trim(), "yellow"),
        ...current.activities,
      ],
    }));
    setTitle("");
    setDescription("");
    setDueDate("");
    setNotice("The compliance checklist item was added.");
  };

  const toggleCompliance = (itemId: string) => {
    updateTpcPortalState((current) => ({
      ...current,
      complianceItems: current.complianceItems.map((item) =>
        item.id === itemId
          ? { ...item, status: item.status === "complete" ? "pending" : "complete" }
          : item,
      ),
      activities: [
        createTpcActivity(
          "Compliance checklist updated",
          "A placement compliance item changed status.",
          "yellow",
        ),
        ...current.activities,
      ],
    }));
  };

  return (
    <TpcPageShell
      active="compliance"
      description="Track placement-cell disclosures, student consent, and key recruiting safeguards."
      persistenceWarning={persistenceWarning}
      title="Placement compliance"
    >
      <section className="student-panel tpc-compliance-summary">
        <span className="tpc-compliance-summary__icon">
          <ShieldCheck aria-hidden="true" />
        </span>
        <div>
          <p className="student-eyebrow">Cycle checklist</p>
          <h2>
            {completed} of {state.complianceItems.length} items complete
          </h2>
          <p>Keep placement details accurate and student data handling clear.</p>
        </div>
        <div
          aria-label={`Compliance checklist ${progress}% complete`}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={progress}
          className="tpc-compliance-progress"
          role="progressbar"
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      </section>
      <div className="tpc-management-columns">
        <section aria-label="Compliance checklist" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Operational checks</p>
              <h2>Checklist</h2>
            </div>
            <FileCheck2 aria-hidden="true" />
          </div>
          <div className="tpc-checklist">
            {state.complianceItems.length ? (
              state.complianceItems.map((item) => (
                <article className="tpc-checklist-item" key={item.id}>
                  <span className={`tpc-checklist-item__icon is-${item.status}`}>
                    {item.status === "complete" ? (
                      <CheckCircle2 aria-hidden="true" />
                    ) : (
                      <CircleAlert aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                    <small>Due {formatTpcDate(item.dueDate)}</small>
                  </div>
                  <Button
                    className="campus-button campus-button--outline"
                    onClick={() => toggleCompliance(item.id)}
                    type="button"
                    variant="outline"
                  >
                    {item.status === "complete" ? "Reopen" : "Mark complete"}
                  </Button>
                </article>
              ))
            ) : (
              <div className="student-empty-inline">
                <ShieldCheck aria-hidden="true" />
                <p>No compliance items yet. Add a check to begin tracking this cycle.</p>
              </div>
            )}
          </div>
        </section>
        <form className="student-panel tpc-form" onSubmit={addChecklistItem}>
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Keep an eye on a new requirement</p>
              <h2>Add checklist item</h2>
            </div>
            <Plus aria-hidden="true" />
          </div>
          <div className="student-form-field">
            <label htmlFor="tpc-compliance-title">Requirement</label>
            <input
              id="tpc-compliance-title"
              onChange={(event) => setTitle(event.target.value)}
              required
              value={title}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="tpc-compliance-description">Details</label>
            <textarea
              id="tpc-compliance-description"
              onChange={(event) => setDescription(event.target.value)}
              required
              rows={3}
              value={description}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="tpc-compliance-date">Due date</label>
            <input
              id="tpc-compliance-date"
              min={new Date().toISOString().slice(0, 10)}
              onChange={(event) => setDueDate(event.target.value)}
              required
              type="date"
              value={dueDate}
            />
          </div>
          {notice ? <TpcMessage>{notice}</TpcMessage> : null}
          <Button className="campus-button campus-button--ink" type="submit">
            Add checklist item <Plus aria-hidden="true" />
          </Button>
        </form>
      </div>
    </TpcPageShell>
  );
}

export function TpcReportsPage() {
  const { state, persistenceWarning } = useTpcPortalState();
  const metrics = getTpcOverviewMetrics(state);
  const totalApplications = state.applications.length;
  const statusCounts = applicationStatuses.map((status) => ({
    status,
    label: applicationStatusLabels[status],
    count: state.applications.filter((application) => application.status === status).length,
  }));
  const reportRows = [
    ["Company", "Role", "Status", "Applicants", "Eligible students", "Deadline"],
    ...state.drives.map((drive) => [
      drive.company,
      drive.role,
      drive.status,
      state.applications.filter((application) => application.driveId === drive.id).length,
      drive.eligibleStudentCount,
      drive.deadline,
    ]),
  ];
  const reportCsv = reportRows
    .map((row) => row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
  const reportHref = `data:text/csv;charset=utf-8,${encodeURIComponent(reportCsv)}`;

  return (
    <TpcPageShell
      active="reports"
      description="A live snapshot of cycle progress, active recruitment, and application outcomes."
      persistenceWarning={persistenceWarning}
      title="Placement reports & analytics"
    >
      <div className="tpc-report-toolbar">
        <p>Current cycle · 2026–27 · Updated from this tab’s demo data</p>
        <a
          className="campus-button campus-button--outline tpc-download-link"
          download="campusloop-placement-report.csv"
          href={reportHref}
        >
          Download drive report <ArrowDownToLine aria-hidden="true" />
        </a>
      </div>
      <section
        aria-label="Placement cycle report metrics"
        className="student-stat-grid tpc-report-stat-grid"
      >
        <article className="student-stat-card student-stat-card--sage">
          <span className="student-stat-card__icon">
            <UsersRound aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">Registered students</span>
          <strong>{metrics.registeredStudents}</strong>
          <small>Placement-cycle roster</small>
        </article>
        <article className="student-stat-card student-stat-card--pink">
          <span className="student-stat-card__icon">
            <Building2 aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">Participating companies</span>
          <strong>{metrics.participatingCompanies}</strong>
          <small>Recruitment partners</small>
        </article>
        <article className="student-stat-card student-stat-card--blue">
          <span className="student-stat-card__icon">
            <BadgeCheck aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">Students placed</span>
          <strong>{metrics.placedStudents}</strong>
          <small>Recorded offers</small>
        </article>
        <article className="student-stat-card student-stat-card--yellow">
          <span className="student-stat-card__icon">
            <ClipboardCheck aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">In-progress applications</span>
          <strong>{metrics.applicationsInProgress}</strong>
          <small>{metrics.shortlistedStudents} students shortlisted</small>
        </article>
      </section>
      <div className="tpc-management-columns">
        <section aria-label="Application stage breakdown" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Where applications stand</p>
              <h2>Application stages</h2>
            </div>
            <FileText aria-hidden="true" />
          </div>
          <div className="tpc-report-bars">
            {statusCounts.map(({ status, label, count }) => {
              const percent = totalApplications ? Math.round((count / totalApplications) * 100) : 0;
              return (
                <div className="tpc-report-bar" key={status}>
                  <div>
                    <span>{label}</span>
                    <strong>{count}</strong>
                  </div>
                  <span
                    aria-label={`${label}: ${count} applications`}
                    className={`tpc-report-bar__track is-${status}`}
                    role="img"
                  >
                    <span style={{ width: `${percent}%` }} />
                  </span>
                </div>
              );
            })}
          </div>
        </section>
        <section aria-label="Drive performance report" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Partner-by-partner view</p>
              <h2>Drive performance</h2>
            </div>
            <Building2 aria-hidden="true" />
          </div>
          <div className="tpc-report-drive-list">
            {state.drives.map((drive) => {
              const applications = state.applications.filter(
                (application) => application.driveId === drive.id,
              );
              const shortlisted = applications.filter(
                (application) => application.status === "shortlisted",
              ).length;
              return (
                <article className="tpc-report-drive" key={drive.id}>
                  <span className="tpc-company-mark">{getTpcCompanyInitials(drive.company)}</span>
                  <span>
                    <strong>{drive.company}</strong>
                    <small>{drive.role}</small>
                  </span>
                  <span className="tpc-report-drive__count">
                    <strong>{applications.length}</strong>
                    <small>applicants</small>
                  </span>
                  <span className="tpc-report-drive__count">
                    <strong>{shortlisted}</strong>
                    <small>shortlisted</small>
                  </span>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </TpcPageShell>
  );
}
