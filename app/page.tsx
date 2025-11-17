"use client";

import { useMemo, useState } from "react";

type ServiceDetails = {
  funeralDate?: string;
  funeralTime?: string;
  funeralLocation?: string;
  visitationLocation?: string;
  visitationTime?: string;
  customs?: string;
  burialOrCremation?: string;
};

export default function Page() {
  const [fullName, setFullName] = useState("");
  const [dateOfDeath, setDateOfDeath] = useState("");
  const [age, setAge] = useState("");
  const [placeOfDeath, setPlaceOfDeath] = useState("");
  const [causeOfDeath, setCauseOfDeath] = useState("");

  const [birthDate, setBirthDate] = useState("");
  const [placeOfBirth, setPlaceOfBirth] = useState("");
  const [careerEducation, setCareerEducation] = useState("");
  const [hobbies, setHobbies] = useState("");
  const [familyRoles, setFamilyRoles] = useState("");

  const [survivedBy, setSurvivedBy] = useState("");
  const [predeceasedBy, setPredeceasedBy] = useState("");

  const [service, setService] = useState<ServiceDetails>({});
  const [memorialRequests, setMemorialRequests] = useState("");
  const [condolencesInfo, setCondolencesInfo] = useState("");

  const obituary = useMemo(() => {
    const lines: string[] = [];

    // 1. Opening Statement
    if (fullName && dateOfDeath) {
      lines.push(`With heavy hearts, we announce the passing of ${fullName} on ${formatDate(dateOfDeath)}.`);
    } else if (fullName) {
      lines.push(`With heavy hearts, we announce the passing of ${fullName}.`);
    }

    // 2. Personal Details
    const personalBits: string[] = [];
    if (age) personalBits.push(`${age} years old`);
    if (placeOfDeath) personalBits.push(`in ${placeOfDeath}`);
    if (causeOfDeath) personalBits.push(`after ${causeOfDeath}`);
    if (personalBits.length) lines.push(capitalizeFirst(joinBits(personalBits)) + ".");

    // 3. Biographical Summary
    const bio: string[] = [];
    if (birthDate || placeOfBirth) {
      const birthParts: string[] = [];
      if (birthDate) birthParts.push(`born on ${formatDate(birthDate)}`);
      if (placeOfBirth) birthParts.push(`in ${placeOfBirth}`);
      if (birthParts.length) bio.push(capitalizeFirst(joinBits(birthParts)) + ".");
    }
    if (careerEducation) bio.push(careerEducation.trim().replace(/\s+/g, " "));
    if (hobbies) bio.push(hobbies.trim().replace(/\s+/g, " "));
    if (familyRoles) bio.push(familyRoles.trim().replace(/\s+/g, " "));
    if (bio.length) lines.push(bio.join(" "));

    // 4. Surviving Family
    if (survivedBy) {
      lines.push(`They are survived by ${normalizeSentence(survivedBy)}.`);
    }
    if (predeceasedBy) {
      lines.push(`They were predeceased by ${normalizeSentence(predeceasedBy)}.`);
    }

    // 5. Service Details
    const svc: string[] = [];
    if (service.funeralDate || service.funeralTime || service.funeralLocation) {
      const parts: string[] = [];
      if (service.funeralDate) parts.push(`${formatDate(service.funeralDate)}`);
      if (service.funeralTime) parts.push(`${service.funeralTime}`);
      if (service.funeralLocation) parts.push(`at ${service.funeralLocation}`);
      if (parts.length) svc.push(`A funeral or memorial service will be held on ${parts.join(" ")}.`);
    }
    if (service.visitationLocation || service.visitationTime) {
      const parts: string[] = [];
      if (service.visitationLocation) parts.push(`Visitation will be held at ${service.visitationLocation}`);
      if (service.visitationTime) parts.push(`from ${service.visitationTime}`);
      if (parts.length) svc.push(parts.join(" ") + ".");
    }
    if (service.customs) svc.push(normalizeSentence(service.customs) + ".");
    if (service.burialOrCremation) svc.push(normalizeSentence(service.burialOrCremation) + ".");
    if (svc.length) lines.push(svc.join(" "));

    // 6. Memorial Requests
    if (memorialRequests) {
      lines.push(normalizeSentence(memorialRequests) + ".");
    }

    // 7. Condolences
    if (condolencesInfo) {
      lines.push(normalizeSentence(condolencesInfo) + ".");
    }

    return lines.filter(Boolean).join("\n\n");
  }, [fullName, dateOfDeath, age, placeOfDeath, causeOfDeath, birthDate, placeOfBirth, careerEducation, hobbies, familyRoles, survivedBy, predeceasedBy, service, memorialRequests, condolencesInfo]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(obituary);
      alert("Obituary copied to clipboard.");
    } catch {
      alert("Unable to copy. Please select and copy manually.");
    }
  };

  const printDocument = () => {
    window.print();
  };

  return (
    <div className="grid">
      <section className="card">
        <h2>Details</h2>
        <div className="grid-2">
          <div className="field">
            <label>Full Name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name of Deceased" />
          </div>
          <div className="field">
            <label>Date of Death</label>
            <input type="date" value={dateOfDeath} onChange={(e) => setDateOfDeath(e.target.value)} />
          </div>
          <div className="field">
            <label>Age</label>
            <input value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g., 84" />
          </div>
          <div className="field">
            <label>Place of Death</label>
            <input value={placeOfDeath} onChange={(e) => setPlaceOfDeath(e.target.value)} placeholder="City, State, Country" />
          </div>
          <div className="field">
            <label>Cause of Death (optional)</label>
            <input value={causeOfDeath} onChange={(e) => setCauseOfDeath(e.target.value)} placeholder="a brief, respectful phrase" />
          </div>
        </div>

        <h3>Biographical Summary</h3>
        <div className="grid-2">
          <div className="field">
            <label>Birth Date</label>
            <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
          </div>
          <div className="field">
            <label>Place of Birth</label>
            <input value={placeOfBirth} onChange={(e) => setPlaceOfBirth(e.target.value)} placeholder="City, State, Country" />
          </div>
        </div>
        <div className="field">
          <label>Career, Education, Achievements</label>
          <textarea rows={3} value={careerEducation} onChange={(e) => setCareerEducation(e.target.value)} placeholder="Degrees, institutions, roles, honors, and notable accomplishments." />
        </div>
        <div className="field">
          <label>Hobbies, Passions, Community</label>
          <textarea rows={3} value={hobbies} onChange={(e) => setHobbies(e.target.value)} placeholder="Volunteer work, clubs, arts, sports, service, and what brought them joy." />
        </div>
        <div className="field">
          <label>Role as Family Member</label>
          <textarea rows={2} value={familyRoles} onChange={(e) => setFamilyRoles(e.target.value)} placeholder="Beloved spouse to..., devoted parent of..., cherished sibling to..." />
        </div>

        <h3>Family</h3>
        <div className="field">
          <label>Surviving Family</label>
          <textarea rows={3} value={survivedBy} onChange={(e) => setSurvivedBy(e.target.value)} placeholder="List immediate survivors (spouse, children, parents, siblings, grandchildren)." />
        </div>
        <div className="field">
          <label>Predeceased By (optional)</label>
          <textarea rows={2} value={predeceasedBy} onChange={(e) => setPredeceasedBy(e.target.value)} placeholder="E.g., parents' names, spouse, child, siblings" />
        </div>

        <h3>Service Details</h3>
        <div className="grid-2">
          <div className="field">
            <label>Service Date</label>
            <input type="date" value={service.funeralDate || ""} onChange={(e) => setService((s) => ({ ...s, funeralDate: e.target.value }))} />
          </div>
          <div className="field">
            <label>Service Time</label>
            <input value={service.funeralTime || ""} onChange={(e) => setService((s) => ({ ...s, funeralTime: e.target.value }))} placeholder="e.g., 11:00 AM" />
          </div>
          <div className="field">
            <label>Service Location</label>
            <input value={service.funeralLocation || ""} onChange={(e) => setService((s) => ({ ...s, funeralLocation: e.target.value }))} placeholder="Chapel, address, city" />
          </div>
          <div className="field">
            <label>Visitation Location</label>
            <input value={service.visitationLocation || ""} onChange={(e) => setService((s) => ({ ...s, visitationLocation: e.target.value }))} placeholder="Funeral home, address" />
          </div>
          <div className="field">
            <label>Visitation Time</label>
            <input value={service.visitationTime || ""} onChange={(e) => setService((s) => ({ ...s, visitationTime: e.target.value }))} placeholder="e.g., 5:00?7:00 PM" />
          </div>
          <div className="field">
            <label>Customs/Notes</label>
            <input value={service.customs || ""} onChange={(e) => setService((s) => ({ ...s, customs: e.target.value }))} placeholder="Religious or cultural customs to observe" />
          </div>
          <div className="field">
            <label>Burial/Cremation Details</label>
            <input value={service.burialOrCremation || ""} onChange={(e) => setService((s) => ({ ...s, burialOrCremation: e.target.value }))} placeholder="Cemetery or cremation arrangements (if public)" />
          </div>
        </div>

        <h3>Memorial & Condolences</h3>
        <div className="field">
          <label>Memorial Requests</label>
          <textarea rows={2} value={memorialRequests} onChange={(e) => setMemorialRequests(e.target.value)} placeholder="In lieu of flowers, donations may be made to..." />
        </div>
        <div className="field">
          <label>Condolences/Contact</label>
          <textarea rows={2} value={condolencesInfo} onChange={(e) => setCondolencesInfo(e.target.value)} placeholder="Online guestbook link or funeral home contact details" />
        </div>
      </section>

      <section className="card">
        <h2>Preview</h2>
        <div className="actions">
          <button className="secondary" onClick={copyToClipboard}>Copy</button>
          <button onClick={printDocument}>Print / Save as PDF</button>
        </div>
        <article className="preview" aria-live="polite">
          {obituary ? (
            <pre>{obituary}</pre>
          ) : (
            <p className="muted">Fill in the fields to generate the obituary.</p>
          )}
        </article>
      </section>
    </div>
  );
}

function formatDate(value?: string) {
  if (!value) return "";
  try {
    const d = new Date(value);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return value;
  }
}

function capitalizeFirst(text: string) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function joinBits(bits: string[]) {
  return bits.filter(Boolean).join(", ");
}

function normalizeSentence(text: string) {
  const t = text.trim().replace(/\s+/g, " ");
  if (!t) return t;
  return /[.!?]$/.test(t) ? t : t;
}
