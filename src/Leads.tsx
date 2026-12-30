/* Private page for the team: every enquiry from the website, with a status and notes. */
import { type FormEvent, useEffect, useState } from "react";
import { LEAD_STATUSES, type LeadStatus } from "./enquiry";

type Lead = {
  id: number;
  ref: string;
  created: string;
  updated: string;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  type: string;
  message: string;
  status: LeadStatus;
  notes: string;
};

const KEY = "nextjillion-leads";

async function call(key: string, path = "", method = "GET", body?: unknown) {
  const response = await fetch(`/api/leads${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

/* 0810… becomes 234810…, which is what WhatsApp links need. */
const whatsappNumber = (phone: string) => phone.replace(/\D/g, "").replace(/^0(?!0)/, "234");

function download(leads: Lead[]) {
  const columns = [
    "ref",
    "created",
    "name",
    "phone",
    "email",
    "organisation",
    "type",
    "message",
    "status",
    "notes",
  ] as const;
  const cell = (value: string) => {
    // Stops a spreadsheet from running a message that starts like a formula.
    const safe = /^[=+\-@\t\r]/.test(value) && !/^\+[\d\s()-]+$/.test(value) ? `'${value}` : value;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const rows = [columns.join(","), ...leads.map((l) => columns.map((c) => cell(l[c])).join(","))];
  const url = URL.createObjectURL(new Blob(["\ufeff", rows.join("\r\n")], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "nextjillion-enquiries.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function LeadRow({
  lead,
  onSave,
  onDelete,
}: {
  lead: Lead;
  onSave: (id: number, status: LeadStatus, notes: string) => Promise<void>;
  onDelete: (lead: Lead) => void;
}) {
  const [notes, setNotes] = useState(lead.notes);
  return (
    <article className="lead">
      <div>
        <h2>{lead.name}</h2>
        <p className="lead-meta">
          {[lead.organisation, lead.type].filter(Boolean).join(" · ")}
          <br />
          {lead.ref} · {when(lead.created)}
        </p>
        <p className="lead-contact">
          {lead.phone && (
            <>
              <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>
              <a
                href={`https://wa.me/${whatsappNumber(lead.phone)}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </>
          )}
          {lead.email && <a href={`mailto:${lead.email}`}>{lead.email}</a>}
        </p>
      </div>
      <p className="lead-message">{lead.message}</p>
      <div className="lead-work">
        <label>
          Status
          <select
            value={lead.status}
            onChange={(e) => onSave(lead.id, e.target.value as LeadStatus, notes)}
          >
            {LEAD_STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label>
          Notes
          <textarea
            rows={2}
            maxLength={4000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
        <div className="lead-actions">
          <button
            type="button"
            className="text-button"
            disabled={notes === lead.notes}
            onClick={() => onSave(lead.id, lead.status, notes)}
          >
            {notes === lead.notes ? "Notes saved" : "Save notes"}
          </button>
          <button type="button" className="text-button danger" onClick={() => onDelete(lead)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export function Leads() {
  const [key, setKey] = useState(() =>
    typeof window === "undefined" ? "" : (sessionStorage.getItem(KEY) ?? ""),
  );
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [show, setShow] = useState<LeadStatus | "All">("All");
  const [problem, setProblem] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Keeps this page out of Google.
    const tag = document.createElement("meta");
    tag.name = "robots";
    tag.content = "noindex";
    document.head.append(tag);
    return () => tag.remove();
  }, []);

  function failed(e: unknown) {
    setProblem(e instanceof Error ? e.message : "Something went wrong.");
    if ((e as { status?: number }).status === 401) signOut();
  }
  function signOut() {
    sessionStorage.removeItem(KEY);
    setKey("");
    setLeads(null);
  }
  async function load(withKey: string) {
    setLoading(true);
    setProblem("");
    try {
      const result = await call(withKey);
      sessionStorage.setItem(KEY, withKey);
      setKey(withKey);
      setLeads(result.leads);
    } catch (e) {
      failed(e);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (key) load(key);
  }, []);

  async function save(id: number, status: LeadStatus, notes: string) {
    try {
      await call(key, `/${id}`, "PATCH", { status, notes });
      setLeads((all) => all!.map((l) => (l.id === id ? { ...l, status, notes } : l)));
      setProblem("");
    } catch (e) {
      failed(e);
    }
  }
  async function remove(lead: Lead) {
    if (!window.confirm(`Delete the enquiry from ${lead.name}? You cannot undo this.`)) return;
    try {
      await call(key, `/${lead.id}`, "DELETE");
      setLeads((all) => all!.filter((l) => l.id !== lead.id));
      setProblem("");
    } catch (e) {
      failed(e);
    }
  }

  if (!leads)
    return (
      <section className="leads leads-door">
        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            load(String(new FormData(e.currentTarget).get("password")).trim());
          }}
        >
          <h1>Enquiries</h1>
          <label>
            Team password
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <button className="submit-button" type="submit" disabled={loading} aria-live="polite">
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" /> Opening…
              </>
            ) : (
              "Open"
            )}
          </button>
          {problem && (
            <div className="form-error" role="alert">
              {problem}
            </div>
          )}
        </form>
      </section>
    );

  const shown = leads.filter((lead) => show === "All" || lead.status === show);
  return (
    <section className="leads">
      <div className="container">
        <div className="leads-head">
          <h1>Enquiries</h1>
          <div>
            <button
              type="button"
              className="text-button"
              disabled={loading}
              onClick={() => load(key)}
            >
              {loading ? "Refreshing…" : "Refresh"}
            </button>
            <button
              type="button"
              className="text-button"
              onClick={() => download(shown)}
              disabled={!shown.length}
            >
              Download for Excel
            </button>
            <button type="button" className="text-button" onClick={signOut}>
              Sign out
            </button>
          </div>
        </div>
        <div className="filter-row" role="group" aria-label="Show enquiries by status">
          {(["All", ...LEAD_STATUSES] as const).map((status) => (
            <button
              type="button"
              key={status}
              className={show === status ? "active" : ""}
              aria-pressed={show === status}
              onClick={() => setShow(status)}
            >
              {status}{" "}
              {status === "All" ? leads.length : leads.filter((l) => l.status === status).length}
            </button>
          ))}
        </div>
        {problem && (
          <div className="form-error" role="alert">
            {problem}
          </div>
        )}
        {shown.length ? (
          shown.map((lead) => <LeadRow key={lead.id} lead={lead} onSave={save} onDelete={remove} />)
        ) : (
          <p className="leads-empty">No enquiries here yet.</p>
        )}
      </div>
    </section>
  );
}
