import "./AccountPages.css";
import { Bell, CalendarDays, Clock, KeyRound, Mail, MapPin, Phone, Shield, UserRound } from "lucide-react";
import { useMemo, useState } from "react";

const hearings = [
  { id: 1, date: "2026-06-22", time: "10:30 AM", title: "Sharma Merger Dispute", court: "Delhi High Court", status: "Confirmed" },
  { id: 2, date: "2026-06-24", time: "02:00 PM", title: "TechVentures IP Infringement", court: "District Court Bench 4", status: "Scheduled" },
  { id: 3, date: "2026-06-28", time: "11:15 AM", title: "Nexus Fintech Compliance", court: "NCLT Mumbai", status: "Pending" },
];

function Toggle({ checked, onClick }) {
  return (
    <button className={`account-toggle ${checked ? "is-on" : ""}`} onClick={onClick} type="button" aria-pressed={checked}>
      <span />
    </button>
  );
}

export function MyProfilePage() {
  const [profile, setProfile] = useState({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.j@lawfirm.com",
    phone: "+91 98100 11234",
    role: "Senior Attorney",
    location: "New Delhi, India",
    barNo: "D/1234/2015",
    specialization: "Corporate & IP Law",
  });
  const [saved, setSaved] = useState(false);

  const initials = `${profile.firstName[0] || ""}${profile.lastName[0] || ""}`.toUpperCase();
  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="account-page">
      <div className="account-hero">
        <div className="account-avatar">{initials || "SJ"}</div>
        <div>
          <h2>{profile.firstName} {profile.lastName}</h2>
          <p>{profile.role} · {profile.specialization}</p>
        </div>
      </div>

      <div className="account-grid">
        <div className="account-panel account-span-2">
          <div className="account-panel-title">Profile Details</div>
          <div className="account-form-grid">
            {[
              ["First Name", "firstName"],
              ["Last Name", "lastName"],
              ["Email", "email"],
              ["Phone", "phone"],
              ["Role", "role"],
              ["Location", "location"],
              ["Bar Enrollment No.", "barNo"],
              ["Specialization", "specialization"],
            ].map(([label, key]) => (
              <label key={key}>
                <span>{label}</span>
                <input value={profile[key]} onChange={(event) => setProfile((prev) => ({ ...prev, [key]: event.target.value }))} />
              </label>
            ))}
          </div>
          <button className="account-primary-btn" onClick={save}>{saved ? "Saved" : "Save Changes"}</button>
        </div>

        <div className="account-panel">
          <div className="account-panel-title">Contact Card</div>
          <div className="account-list">
            <div><Mail size={15} /> {profile.email}</div>
            <div><Phone size={15} /> {profile.phone}</div>
            <div><MapPin size={15} /> {profile.location}</div>
            <div><UserRound size={15} /> {profile.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MyCalendarPage() {
  const [events, setEvents] = useState(hearings);
  const [showEventModal, setShowEventModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    date: "2026-06-22",
    time: "10:00 AM",
    title: "",
    court: "",
    status: "Scheduled",
  });

  const upcoming = useMemo(() => events.filter((item) => item.status !== "Completed"), [events]);
  const eventDays = useMemo(
    () => events.map((event) => new Date(event.date).getDate()).filter((day) => !Number.isNaN(day)),
    [events]
  );

  const addEvent = (event) => {
    event.preventDefault();
    if (!newEvent.title.trim()) return;

    setEvents((current) => [
      {
        id: Date.now(),
        date: newEvent.date,
        time: newEvent.time || "TBD",
        title: newEvent.title.trim(),
        court: newEvent.court.trim() || "Client Meeting",
        status: newEvent.status,
      },
      ...current,
    ]);
    setNewEvent({
      date: "2026-06-22",
      time: "10:00 AM",
      title: "",
      court: "",
      status: "Scheduled",
    });
    setShowEventModal(false);
  };

  return (
    <div className="account-page">
      <div className="account-page-header">
        <div>
          <h2>My Calendar</h2>
          <p>Upcoming hearings, court reminders, and case events.</p>
        </div>
        <button className="account-primary-btn" onClick={() => setShowEventModal(true)}><CalendarDays size={15} /> Add Event</button>
      </div>

      <div className="account-calendar-layout">
        <div className="account-panel">
          <div className="account-panel-title">June 2026</div>
          <div className="account-month-grid">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}
            {Array.from({ length: 35 }, (_, index) => {
              const day = index + 1;
              const hasEvent = eventDays.includes(day);
              return <button className={hasEvent ? "has-event" : ""} key={day}>{day <= 30 ? day : ""}</button>;
            })}
          </div>
        </div>

        <div className="account-panel">
          <div className="account-panel-title">Upcoming</div>
          <div className="account-event-list">
            {upcoming.map((event) => (
              <div className="account-event" key={event.id}>
                <div className="account-event-date">
                  <strong>{new Date(event.date).toLocaleDateString("en-IN", { day: "2-digit" })}</strong>
                  <span>{new Date(event.date).toLocaleDateString("en-IN", { month: "short" })}</span>
                </div>
                <div>
                  <h4>{event.title}</h4>
                  <p><Clock size={13} /> {event.time} · {event.court}</p>
                  <span>{event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showEventModal && (
        <div className="account-modal-backdrop" onClick={() => setShowEventModal(false)}>
          <form className="account-event-modal" onSubmit={addEvent} onClick={(event) => event.stopPropagation()}>
            <div className="account-modal-header">
              <div>
                <h3>Add Calendar Event</h3>
                <p>Schedule a hearing, meeting, reminder, or client follow-up.</p>
              </div>
              <button type="button" onClick={() => setShowEventModal(false)}>x</button>
            </div>

            <div className="account-modal-grid">
              <label>
                <span>Event Title *</span>
                <input
                  autoFocus
                  value={newEvent.title}
                  onChange={(event) => setNewEvent((prev) => ({ ...prev, title: event.target.value }))}
                  placeholder="e.g. Client consultation"
                />
              </label>
              <label>
                <span>Location / Court</span>
                <input
                  value={newEvent.court}
                  onChange={(event) => setNewEvent((prev) => ({ ...prev, court: event.target.value }))}
                  placeholder="e.g. Delhi High Court"
                />
              </label>
              <label>
                <span>Date</span>
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(event) => setNewEvent((prev) => ({ ...prev, date: event.target.value }))}
                />
              </label>
              <label>
                <span>Time</span>
                <input
                  value={newEvent.time}
                  onChange={(event) => setNewEvent((prev) => ({ ...prev, time: event.target.value }))}
                  placeholder="10:00 AM"
                />
              </label>
              <label>
                <span>Status</span>
                <select
                  value={newEvent.status}
                  onChange={(event) => setNewEvent((prev) => ({ ...prev, status: event.target.value }))}
                >
                  <option>Scheduled</option>
                  <option>Confirmed</option>
                  <option>Pending</option>
                </select>
              </label>
            </div>

            <div className="account-modal-actions">
              <button type="button" className="account-secondary-btn" onClick={() => setShowEventModal(false)}>Cancel</button>
              <button type="submit" className="account-primary-btn">Add Event</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export function AccountSettingsPage() {
  const [settings, setSettings] = useState({
    twoFactor: true,
    loginAlerts: true,
    hearingReminders: true,
    weeklyDigest: false,
  });

  const update = (key) => setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="account-page">
      <div className="account-page-header">
        <div>
          <h2>Account Settings</h2>
          <p>Security, notifications, and session preferences.</p>
        </div>
      </div>

      <div className="account-grid">
        <div className="account-panel">
          <div className="account-panel-title"><Shield size={15} /> Security</div>
          <div className="account-setting-row">
            <div>
              <strong>Two-factor authentication</strong>
              <span>Require a second step during sign in.</span>
            </div>
            <Toggle checked={settings.twoFactor} onClick={() => update("twoFactor")} />
          </div>
          <div className="account-setting-row">
            <div>
              <strong>Login alerts</strong>
              <span>Notify when a new device signs in.</span>
            </div>
            <Toggle checked={settings.loginAlerts} onClick={() => update("loginAlerts")} />
          </div>
          <button className="account-secondary-btn"><KeyRound size={15} /> Change Password</button>
        </div>

        <div className="account-panel">
          <div className="account-panel-title"><Bell size={15} /> Notifications</div>
          <div className="account-setting-row">
            <div>
              <strong>Hearing reminders</strong>
              <span>Send alerts before every court date.</span>
            </div>
            <Toggle checked={settings.hearingReminders} onClick={() => update("hearingReminders")} />
          </div>
          <div className="account-setting-row">
            <div>
              <strong>Weekly digest</strong>
              <span>Receive a weekly matter summary.</span>
            </div>
            <Toggle checked={settings.weeklyDigest} onClick={() => update("weeklyDigest")} />
          </div>
        </div>
      </div>
    </div>
  );
}
