"use client";

import { useMemo, useState } from "react";

type ApplicationStatus =
  | "Planned"
  | "Applied"
  | "Interview"
  | "Task"
  | "Rejected"
  | "Offer";

type Application = {
  id: number;
  company: string;
  role: string;
  status: ApplicationStatus;
  location: string;
  mode: "Remote" | "Hybrid" | "On-site";
  date: string;
  nextStep: string;
  notes: string;
  priority: "High" | "Medium" | "Low";
};

const applications: Application[] = [
  {
    id: 1,
    company: "Northwind Studio",
    role: "Junior Frontend Developer",
    status: "Applied",
    location: "Gdansk / Remote",
    mode: "Hybrid",
    date: "2026-06-12",
    nextStep: "Wait for recruiter response",
    notes: "Portfolio link included. Highlighted React and TypeScript projects.",
    priority: "High",
  },
  {
    id: 2,
    company: "Baltic Product Lab",
    role: "Frontend Intern",
    status: "Interview",
    location: "Remote",
    mode: "Remote",
    date: "2026-06-10",
    nextStep: "Prepare project walkthrough",
    notes: "Good match for portfolio storytelling and product thinking.",
    priority: "High",
  },
  {
    id: 3,
    company: "Greenhouse Apps",
    role: "React Developer Trainee",
    status: "Task",
    location: "Gdynia",
    mode: "Hybrid",
    date: "2026-06-08",
    nextStep: "Submit recruitment task",
    notes: "Task requires small UI with filtering and local state.",
    priority: "High",
  },
  {
    id: 4,
    company: "Pixel Harbor",
    role: "Web Content Specialist",
    status: "Planned",
    location: "Sopot",
    mode: "On-site",
    date: "2026-06-15",
    nextStep: "Adjust CV summary",
    notes: "Role combines content, documentation and basic frontend skills.",
    priority: "Medium",
  },
  {
    id: 5,
    company: "Archive Systems",
    role: "Documentation Assistant",
    status: "Applied",
    location: "Remote",
    mode: "Remote",
    date: "2026-06-11",
    nextStep: "Follow up in one week",
    notes: "Strong fit for structured writing and project documentation.",
    priority: "Medium",
  },
  {
    id: 6,
    company: "SoftWorks Academy",
    role: "Junior UI Developer",
    status: "Rejected",
    location: "Remote",
    mode: "Remote",
    date: "2026-06-02",
    nextStep: "Archive and extract feedback",
    notes: "Useful rejection. Need stronger interactive project examples.",
    priority: "Low",
  },
  {
    id: 7,
    company: "Practical Web Tools",
    role: "Frontend Developer",
    status: "Offer",
    location: "Hybrid",
    mode: "Hybrid",
    date: "2026-06-14",
    nextStep: "Compare offer details",
    notes: "Potential offer. Check salary, responsibilities and growth path.",
    priority: "High",
  },
];

const statuses: Array<ApplicationStatus | "All"> = [
  "All",
  "Planned",
  "Applied",
  "Interview",
  "Task",
  "Rejected",
  "Offer",
];

function getStatusClass(status: ApplicationStatus) {
  const classes = {
    Planned: "statusPlanned",
    Applied: "statusApplied",
    Interview: "statusInterview",
    Task: "statusTask",
    Rejected: "statusRejected",
    Offer: "statusOffer",
  };

  return classes[status];
}

function countByStatus(status: ApplicationStatus) {
  return applications.filter((application) => application.status === status)
    .length;
}

export default function Home() {
  const [activeStatus, setActiveStatus] = useState<ApplicationStatus | "All">(
    "All",
  );

  const filteredApplications = useMemo(() => {
    if (activeStatus === "All") {
      return applications;
    }

    return applications.filter(
      (application) => application.status === activeStatus,
    );
  }, [activeStatus]);

  const activeCount = applications.filter(
    (application) =>
      application.status === "Applied" ||
      application.status === "Interview" ||
      application.status === "Task",
  ).length;

  const highPriorityCount = applications.filter(
    (application) => application.priority === "High",
  ).length;

  return (
    <main className="pageShell">
      <section className="hero">
        <div>
          <p className="eyebrow">Project 004 / Job Search Portfolio App</p>
          <h1>Job Application Tracker</h1>
          <p className="heroText">
            A small recruitment dashboard for tracking job applications,
            statuses, next steps, priorities and notes. Built as a practical
            portfolio project for CV preparation.
          </p>
        </div>

        <aside className="heroPanel">
          <p className="panelLabel">Current savepoint</p>
          <strong>JAT_v0.1_STATIC_FILTER_DASHBOARD</strong>
          <span>Static recruitment tracker with status filtering.</span>
        </aside>
      </section>

      <section className="statsGrid">
        <article className="statCard">
          <span>Total applications</span>
          <strong>{applications.length}</strong>
        </article>

        <article className="statCard">
          <span>Active processes</span>
          <strong>{activeCount}</strong>
        </article>

        <article className="statCard">
          <span>High priority</span>
          <strong>{highPriorityCount}</strong>
        </article>

        <article className="statCard">
          <span>Offers</span>
          <strong>{countByStatus("Offer")}</strong>
        </article>
      </section>

      <section className="dashboardGrid">
        <aside className="filterPanel">
          <p className="eyebrow">Status filter</p>
          <h2>Pipeline</h2>

          <div className="filterList">
            {statuses.map((status) => (
              <button
                type="button"
                key={status}
                className={activeStatus === status ? "filterActive" : ""}
                onClick={() => setActiveStatus(status)}
              >
                <span>{status}</span>
                <strong>
                  {status === "All"
                    ? applications.length
                    : countByStatus(status)}
                </strong>
              </button>
            ))}
          </div>
        </aside>

        <section className="applicationsPanel">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Applications</p>
              <h2>
                {activeStatus === "All"
                  ? "All applications"
                  : `${activeStatus} applications`}
              </h2>
            </div>
            <span className="softTag">{filteredApplications.length} shown</span>
          </div>

          <div className="applicationList">
            {filteredApplications.map((application) => (
              <article className="applicationCard" key={application.id}>
                <div className="cardTopline">
                  <div>
                    <p className="company">{application.company}</p>
                    <h3>{application.role}</h3>
                  </div>

                  <span
                    className={`statusBadge ${getStatusClass(
                      application.status,
                    )}`}
                  >
                    {application.status}
                  </span>
                </div>

                <div className="metaRow">
                  <span>{application.location}</span>
                  <span>{application.mode}</span>
                  <span>{application.date}</span>
                  <span>Priority: {application.priority}</span>
                </div>

                <div className="detailGrid">
                  <div>
                    <strong>Next step</strong>
                    <p>{application.nextStep}</p>
                  </div>

                  <div>
                    <strong>Notes</strong>
                    <p>{application.notes}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}