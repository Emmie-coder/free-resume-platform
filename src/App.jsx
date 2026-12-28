import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "free-resume-platform:draft:v1";
const emptyResume = {
  personal: { fullName: "", headline: "", email: "", phone: "", location: "", website: "", linkedin: "" },
  summary: "",
  experience: [{ id: 1, role: "", company: "", location: "", start: "", end: "", details: "" }],
  education: [{ id: 2, qualification: "", institution: "", location: "", start: "", end: "", details: "" }],
  skills: "",
  projects: [{ id: 3, name: "", link: "", details: "" }]
};

function loadDraft() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...emptyResume, ...JSON.parse(saved) } : emptyResume;
  } catch {
    return emptyResume;
  }
}

function Field({ label, value, onChange, placeholder = "", type = "text", wide = false }) {
  return (
    <label className={wide ? "field field-wide" : "field"}>
      <span>{label}</span>
      <input type={type} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function TextField({ label, value, onChange, placeholder = "" }) {
  return (
    <label className="field field-wide">
      <span>{label}</span>
      <textarea value={value || ""} placeholder={placeholder} rows={4} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function SectionHeading({ number, title, hint }) {
  return <div className="section-heading"><span className="step-number">{number}</span><div><h2>{title}</h2>{hint && <p>{hint}</p>}</div></div>;
}

export default function App() {
  const [resume, setResume] = useState(loadDraft);
  const [activeTab, setActiveTab] = useState("edit");
  const [savedAt, setSavedAt] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
        setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      } catch {
        setSavedAt("Could not save on this device");
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [resume]);

  const updatePersonal = (key, value) => setResume((current) => ({
    ...current, personal: { ...current.personal, [key]: value }
  }));
  const updateTop = (key, value) => setResume((current) => ({ ...current, [key]: value }));
  const updateItem = (section, id, key, value) => setResume((current) => ({
    ...current,
    [section]: current[section].map((item) => item.id === id ? { ...item, [key]: value } : item)
  }));
  const addItem = (section, item) => setResume((current) => ({
    ...current, [section]: [...current[section], { ...item, id: Date.now() + Math.random() }]
  }));
  const removeItem = (section, id) => setResume((current) => ({
    ...current, [section]: current[section].filter((item) => item.id !== id)
  }));

  const skills = useMemo(() => resume.skills.split(",").map((s) => s.trim()).filter(Boolean), [resume.skills]);
  const hasContent = Boolean(resume.personal.fullName || resume.summary || resume.experience.some((x) => x.role || x.company));

  function exportJson() {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-resume-data.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function clearDraft() {
    if (!window.confirm("Clear this resume draft from this device? This cannot be undone.")) return;
    localStorage.removeItem(STORAGE_KEY);
    setResume(emptyResume);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Free Resume Platform home"><span className="brand-mark">F</span><span>free<span className="brand-light">resume</span></span></a>
        <div className="topbar-right"><span className="save-status"><i />{savedAt ? `Saved on this device · ${savedAt}` : "Saving draft…"}</span><button className="button button-primary" onClick={() => window.print()}>Print / Save PDF</button></div>
      </header>

      <section className="intro">
        <div className="eyebrow">FREE RESUME BUILDER</div>
        <h1>Build a resume that <em>opens doors.</em></h1>
        <p>Enter your details and see your professional resume take shape instantly. Your draft is saved in this browser on this device.</p>
      </section>

      <div className="workspace">
        <div className="mobile-tabs" role="tablist" aria-label="Workspace view">
          <button className={activeTab === "edit" ? "active" : ""} onClick={() => setActiveTab("edit")}>Edit resume</button>
          <button className={activeTab === "preview" ? "active" : ""} onClick={() => setActiveTab("preview")}>Live preview</button>
        </div>

        <section className={`editor-panel ${activeTab === "preview" ? "mobile-hidden" : ""}`}>
          <div className="panel-title"><div><span className="eyebrow">YOUR INFORMATION</span><h2>Resume details</h2></div><button className="text-button" onClick={exportJson}>Export data ↗</button></div>

          <div className="form-section">
            <SectionHeading number="01" title="Contact information" hint="How employers can reach you." />
            <div className="form-grid">
              <Field label="Full name" value={resume.personal.fullName} onChange={(v) => updatePersonal("fullName", v)} placeholder="e.g. Alex Morgan" />
              <Field label="Professional headline" value={resume.personal.headline} onChange={(v) => updatePersonal("headline", v)} placeholder="e.g. Product Designer" />
              <Field label="Email address" value={resume.personal.email} onChange={(v) => updatePersonal("email", v)} placeholder="alex@email.com" type="email" />
              <Field label="Phone number" value={resume.personal.phone} onChange={(v) => updatePersonal("phone", v)} placeholder="+234 800 000 0000" />
              <Field label="City / Country" value={resume.personal.location} onChange={(v) => updatePersonal("location", v)} placeholder="Lagos, Nigeria" />
              <Field label="Portfolio / Website" value={resume.personal.website} onChange={(v) => updatePersonal("website", v)} placeholder="yourportfolio.com" />
              <Field label="LinkedIn profile" value={resume.personal.linkedin} onChange={(v) => updatePersonal("linkedin", v)} placeholder="linkedin.com/in/yourname" wide />
            </div>
          </div>

          <div className="form-section">
            <SectionHeading number="02" title="Professional summary" hint="A concise introduction tailored to the roles you want." />
            <TextField label="Summary" value={resume.summary} onChange={(v) => updateTop("summary", v)} placeholder="Summarise your experience, strongest capabilities, and the value you bring. Use specific, truthful details." />
          </div>

          <div className="form-section">
            <SectionHeading number="03" title="Work experience" hint="List your most relevant roles first." />
            {resume.experience.map((item, index) => <div className="repeat-card" key={item.id}>
              <div className="repeat-title"><strong>Position {index + 1}</strong>{resume.experience.length > 1 && <button className="remove-button" onClick={() => removeItem("experience", item.id)}>Remove</button>}</div>
              <div className="form-grid">
                <Field label="Job title" value={item.role} onChange={(v) => updateItem("experience", item.id, "role", v)} placeholder="e.g. Finance Analyst" />
                <Field label="Company" value={item.company} onChange={(v) => updateItem("experience", item.id, "company", v)} placeholder="Company name" />
                <Field label="Location" value={item.location} onChange={(v) => updateItem("experience", item.id, "location", v)} placeholder="City / Remote" />
                <Field label="Start date" value={item.start} onChange={(v) => updateItem("experience", item.id, "start", v)} placeholder="Jan 2023" />
                <Field label="End date" value={item.end} onChange={(v) => updateItem("experience", item.id, "end", v)} placeholder="Present" />
                <TextField label="Responsibilities and achievements" value={item.details} onChange={(v) => updateItem("experience", item.id, "details", v)} placeholder={"Use one achievement per line. Include measurable results only when accurate."} />
              </div>
            </div>)}
            <button className="button button-secondary add-button" onClick={() => addItem("experience", { role: "", company: "", location: "", start: "", end: "", details: "" })}>＋ Add another position</button>
          </div>

          <div className="form-section">
            <SectionHeading number="04" title="Education" hint="Include qualifications relevant to your career direction." />
            {resume.education.map((item, index) => <div className="repeat-card" key={item.id}>
              <div className="repeat-title"><strong>Education {index + 1}</strong>{resume.education.length > 1 && <button className="remove-button" onClick={() => removeItem("education", item.id)}>Remove</button>}</div>
              <div className="form-grid">
                <Field label="Qualification" value={item.qualification} onChange={(v) => updateItem("education", item.id, "qualification", v)} placeholder="e.g. B.Sc. Accounting" />
                <Field label="Institution" value={item.institution} onChange={(v) => updateItem("education", item.id, "institution", v)} placeholder="University / College" />
                <Field label="Location" value={item.location} onChange={(v) => updateItem("education", item.id, "location", v)} placeholder="City / Country" />
                <Field label="Start year" value={item.start} onChange={(v) => updateItem("education", item.id, "start", v)} placeholder="2018" />
                <Field label="End year" value={item.end} onChange={(v) => updateItem("education", item.id, "end", v)} placeholder="2022" />
                <TextField label="Additional details (optional)" value={item.details} onChange={(v) => updateItem("education", item.id, "details", v)} placeholder="Relevant coursework, honours, or activities." />
              </div>
            </div>)}
            <button className="button button-secondary add-button" onClick={() => addItem("education", { qualification: "", institution: "", location: "", start: "", end: "", details: "" })}>＋ Add education</button>
          </div>

          <div className="form-section">
            <SectionHeading number="05" title="Skills" hint="Separate skills with commas." />
            <TextField label="Key skills" value={resume.skills} onChange={(v) => updateTop("skills", v)} placeholder="Financial modelling, Excel, SQL, stakeholder management…" />
          </div>

          <div className="form-section">
            <SectionHeading number="06" title="Projects" hint="Show relevant work, portfolio projects, or open-source contributions." />
            {resume.projects.map((item, index) => <div className="repeat-card" key={item.id}>
              <div className="repeat-title"><strong>Project {index + 1}</strong>{resume.projects.length > 1 && <button className="remove-button" onClick={() => removeItem("projects", item.id)}>Remove</button>}</div>
              <div className="form-grid">
                <Field label="Project name" value={item.name} onChange={(v) => updateItem("projects", item.id, "name", v)} placeholder="Project title" />
                <Field label="Project link" value={item.link} onChange={(v) => updateItem("projects", item.id, "link", v)} placeholder="https://…" />
                <TextField label="What you did and the outcome" value={item.details} onChange={(v) => updateItem("projects", item.id, "details", v)} placeholder="Describe your contribution and the result." />
              </div>
            </div>)}
            <button className="button button-secondary add-button" onClick={() => addItem("projects", { name: "", link: "", details: "" })}>＋ Add project</button>
          </div>
          <div className="editor-actions"><button className="text-button danger" onClick={clearDraft}>Clear this draft</button><button className="button button-primary" onClick={() => { setActiveTab("preview"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Review my resume →</button></div>
          <p className="privacy-note">🔒 Your draft is stored locally in this browser. It is not uploaded to a server by this prototype. Avoid using a shared device for sensitive personal information.</p>
        </section>

        <aside className={`preview-panel ${activeTab === "edit" ? "mobile-hidden" : ""}`}>
          <div className="preview-toolbar"><div><span className="eyebrow">LIVE DOCUMENT</span><h2>Resume preview</h2></div><button className="button button-primary" onClick={() => window.print()}>↓ Save as PDF</button></div>
          <article className="resume-paper">
            <header className="resume-header">
              <h1>{resume.personal.fullName || "Your Name"}</h1>
              {resume.personal.headline && <p className="resume-headline">{resume.personal.headline}</p>}
              <div className="contact-line">{[resume.personal.email, resume.personal.phone, resume.personal.location, resume.personal.website, resume.personal.linkedin].filter(Boolean).join("  ·  ") || "Email · Phone · Location · LinkedIn"}</div>
            </header>
            {resume.summary && <section className="resume-section"><h2>Professional Summary</h2><p className="preserve-lines">{resume.summary}</p></section>}
            {resume.experience.some((x) => x.role || x.company || x.details) && <section className="resume-section"><h2>Experience</h2>{resume.experience.filter((x) => x.role || x.company || x.details).map((x) => <div className="resume-entry" key={x.id}><div className="entry-top"><strong>{x.role || "Position"}</strong><span>{[x.start, x.end].filter(Boolean).join(" – ")}</span></div><div className="entry-sub">{[x.company, x.location].filter(Boolean).join(" · ")}</div>{x.details && <p className="preserve-lines">{x.details}</p>}</div>)}</section>}
            {resume.education.some((x) => x.qualification || x.institution || x.details) && <section className="resume-section"><h2>Education</h2>{resume.education.filter((x) => x.qualification || x.institution || x.details).map((x) => <div className="resume-entry" key={x.id}><div className="entry-top"><strong>{x.qualification || "Qualification"}</strong><span>{[x.start, x.end].filter(Boolean).join(" – ")}</span></div><div className="entry-sub">{[x.institution, x.location].filter(Boolean).join(" · ")}</div>{x.details && <p className="preserve-lines">{x.details}</p>}</div>)}</section>}
            {skills.length > 0 && <section className="resume-section"><h2>Skills</h2><p>{skills.join("  ·  ")}</p></section>}
            {resume.projects.some((x) => x.name || x.details) && <section className="resume-section"><h2>Projects</h2>{resume.projects.filter((x) => x.name || x.details).map((x) => <div className="resume-entry" key={x.id}><div className="entry-top"><strong>{x.name || "Project"}</strong>{x.link && <span>{x.link}</span>}</div>{x.details && <p className="preserve-lines">{x.details}</p>}</div>)}</section>}
            {!hasContent && <div className="empty-preview"><div>✳</div><h3>Your resume starts here</h3><p>Fill in the form to see your information appear in this document.</p></div>}
          </article>
          <p className="preview-footnote">Preview updates as you type. For a PDF, choose “Save as PDF” in your browser's print dialog.</p>
        </aside>
      </div>
      <footer className="site-footer"><span>Free Resume Platform</span><span>Open source · Early release</span><a href="https://github.com/Emmie-coder/free-resume-platform" target="_blank" rel="noreferrer">View project on GitHub ↗</a></footer>
    </main>
  );
}
