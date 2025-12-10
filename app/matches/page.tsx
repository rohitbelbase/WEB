"use client";

import { useState } from "react";

type Profile = {
  id: number;
  name: string;
  age: number;
  interests: string[];
  skillsOffer: string[];
  skillsWant: string[];
  bio: string;
};

type MatchResult = {
  score: number;
  reasons: string[];
};

const MATCH_THRESHOLD = 3;

// Demo profiles (we can rename these to your personas later)
const profileA: Profile = {
  id: 1,
  name: "Alice (younger)",
  age: 21,
  interests: ["technology", "gaming", "music"],
  skillsOffer: ["social media", "smartphones"],
  skillsWant: ["cooking", "gardening"],
  bio: "Student who loves tech and wants to learn practical skills.",
};

const profileB: Profile = {
  id: 2,
  name: "Bob (older)",
  age: 68,
  interests: ["gardening", "cooking", "music"],
  skillsOffer: ["cooking", "gardening", "budgeting"],
  skillsWant: ["smartphones", "social media"],
  bio: "Retired chef who enjoys helping younger people.",
};

function toLower(list: string[]) {
  return list.map((item) => item.trim().toLowerCase());
}

function getOverlap(a: string[], b: string[]): string[] {
  const setB = new Set(toLower(b));
  return toLower(a).filter((item) => setB.has(item));
}

/**
 * We calculate a match score between two people:
 * - 3 points every time one person can teach a skill the other wants to learn
 * - 1 point for each interest they both share
 * If the score is high enough, we treat them as a good match.
 */
function getMatch(a: Profile, b: Profile): MatchResult {
  const aTeachB = getOverlap(a.skillsOffer, b.skillsWant);
  const bTeachA = getOverlap(b.skillsOffer, a.skillsWant);
  const commonInterests = getOverlap(a.interests, b.interests);

  const score =
    aTeachB.length * 3 +
    bTeachA.length * 3 +
    commonInterests.length;

  const reasons: string[] = [];

  if (aTeachB.length > 0) {
    reasons.push(
      `${a.name} can teach ${aTeachB.join(", ")} which ${b.name} wants to learn.`
    );
  }

  if (bTeachA.length > 0) {
    reasons.push(
      `${b.name} can teach ${bTeachA.join(", ")} which ${a.name} wants to learn.`
    );
  }

  if (commonInterests.length > 0) {
    reasons.push(`They share interests in ${commonInterests.join(", ")}.`);
  }

  return { score, reasons };
}

export default function MatchesPage() {
  const [status, setStatus] =
    useState<"idle" | "matched" | "no-match" | "unmatched">("idle");
  const [result, setResult] = useState<MatchResult | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);

  const handleRunMatch = () => {
    const res = getMatch(profileA, profileB);
    setResult(res);

    if (res.score >= MATCH_THRESHOLD) {
      setStatus("matched");
      setNotifications([
        `Notification for ${profileA.name}: You matched with ${profileB.name}!`,
        `Notification for ${profileB.name}: You matched with ${profileA.name}!`,
      ]);
    } else {
      setStatus("no-match");
      setNotifications([
        "No match found – not enough shared skills or interests.",
      ]);
    }
  };

  const handleUnmatch = () => {
    if (status !== "matched") return;
    setStatus("unmatched");
    setNotifications((prev) => [
      ...prev,
      "Match has been unmatched by a user.",
    ]);
  };


  const mainStyle: React.CSSProperties = {
    minHeight: "100vh",
    backgroundColor: "#c9f7d4",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: "1150px",
    margin: "0 auto",
    padding: "3rem 1.75rem 3.5rem",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "2.3rem",
    fontWeight: 800,
    marginBottom: "2rem",
    color: "#111827",
    letterSpacing: "-0.02em",
  };

  const profilesRowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "1.75rem",
    marginBottom: "1.75rem",
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: "#ffffff",
    borderRadius: "22px",
    padding: "1.8rem",
    boxShadow: "0 8px 18px rgba(0,0,0,0.06)",
  };

  const cardCompactStyle: React.CSSProperties = {
    ...cardStyle,
    marginBottom: "1.5rem",
  };

  const avatarRowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "0.9rem",
    marginBottom: "0.75rem",
  };

  const avatarStyle: React.CSSProperties = {
    width: "56px",
    height: "56px",
    borderRadius: "999px",
    backgroundColor: "rgba(0, 188, 212, 0.12)",
    border: "2px solid rgba(0, 188, 212, 0.6)",
  };

  const nameStyle: React.CSSProperties = {
    fontSize: "1.25rem",
    fontWeight: 750,
    color: "#111827",
  };

  const smallMuted: React.CSSProperties = {
    fontSize: "0.9rem",
    color: "#6b7280",
  };

  const bodyText: React.CSSProperties = {
    fontSize: "0.95rem",
    color: "#374151",
    lineHeight: 1.5,
  };

  const labelStyle: React.CSSProperties = {
    fontWeight: 650,
    color: "#111827",
  };

  const matchRowStyle: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1.25rem",
  };

  const buttonPrimary: React.CSSProperties = {
    padding: "0.55rem 1.5rem",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#00796b",
    color: "white",
    fontSize: "0.95rem",
    fontWeight: 650,
    cursor: "pointer",
  };

  const buttonPrimaryHover: React.CSSProperties = {
    ...buttonPrimary,
    backgroundColor: "#00695c",
  };

  const buttonOutlineDisabled: React.CSSProperties = {
    padding: "0.55rem 1.5rem",
    borderRadius: "999px",
    border: "1px solid #d1d5db",
    backgroundColor: "#f3f4f6",
    color: "#9ca3af",
    fontSize: "0.95rem",
    fontWeight: 500,
    cursor: "not-allowed",
  };

  const buttonOutlineActive: React.CSSProperties = {
    ...buttonOutlineDisabled,
    backgroundColor: "#ffffff",
    borderColor: "#111827",
    color: "#111827",
    cursor: "pointer",
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: "1.15rem",
    fontWeight: 750,
    marginBottom: "0.75rem",
    color: "#111827",
  };

  const listStyle: React.CSSProperties = {
    paddingLeft: "1.1rem",
    fontSize: "0.95rem",
    color: "#374151",
    lineHeight: 1.5,
  };

  //  render

  return (
    <main style={mainStyle}>
      <div style={containerStyle}>
        {/* heading */}
        <h1 style={titleStyle}>Matching between two profiles</h1>

        {/* profile cards */}
        <div style={profilesRowStyle}>
          {[profileA, profileB].map((p) => (
            <article key={p.id} style={cardStyle}>
              <div style={avatarRowStyle}>
                <div style={avatarStyle} />
                <div>
                  <div style={nameStyle}>{p.name}</div>
                  <div style={smallMuted}>Age {p.age}</div>
                </div>
              </div>

              <p style={{ ...smallMuted, marginBottom: "0.75rem" }}>{p.bio}</p>

              <div style={bodyText}>
                <p>
                  <span style={labelStyle}>Interests:</span>{" "}
                  {p.interests.join(", ")}
                </p>
                <p>
                  <span style={labelStyle}>Can teach:</span>{" "}
                  {p.skillsOffer.join(", ")}
                </p>
                <p>
                  <span style={labelStyle}>Wants to learn:</span>{" "}
                  {p.skillsWant.join(", ")}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* match status + buttons */}
        <section style={{ ...cardCompactStyle }}>
          <div style={matchRowStyle}>
            <div>
              <div
                style={{
                  ...smallMuted,
                  textTransform: "uppercase",
                  fontWeight: 650,
                  letterSpacing: "0.04em",
                }}
              >
                Match status
              </div>
              <div
                style={{
                  marginTop: "0.3rem",
                  fontSize: "1.05rem",
                  fontWeight: 650,
                  color: "#111827",
                }}
              >
                {status === "idle" && "Not run yet"}
                {status === "matched" && "Match found ✅"}
                {status === "no-match" && "No match ❌"}
                {status === "unmatched" && "Unmatched 🚫"}
              </div>

              {result && (
                <div
                  style={{
                    marginTop: "0.3rem",
                    fontSize: "0.95rem",
                    color: "#374151",
                  }}
                >
                  <span style={labelStyle}>Score:</span> {result.score}{" "}
                  (threshold {MATCH_THRESHOLD})
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: "0.9rem" }}>
              {/*  we keep a separate style for clarity */}
              <button
                style={buttonPrimary}
                onMouseOver={(e) =>
                  Object.assign(
                    (e.target as HTMLButtonElement).style,
                    buttonPrimaryHover
                  )
                }
                onMouseOut={(e) =>
                  Object.assign(
                    (e.target as HTMLButtonElement).style,
                    buttonPrimary
                  )
                }
                onClick={handleRunMatch}
              >
                Run matching test
              </button>

              <button
                style={
                  status === "matched"
                    ? buttonOutlineActive
                    : buttonOutlineDisabled
                }
                onClick={handleUnmatch}
                disabled={status !== "matched"}
              >
                Unmatch
              </button>
            </div>
          </div>
        </section>

        {/* why this match */}
        <section style={cardCompactStyle}>
          <h2 style={sectionTitleStyle}>Why this match?</h2>
          {result && result.reasons.length > 0 ? (
            <ul style={listStyle}>
              {result.reasons.map((reason, index) => (
                <li key={index}>{reason}</li>
              ))}
            </ul>
          ) : (
            <p style={{ ...smallMuted, fontSize: "0.95rem" }}>
              Run the matching test to see the reasons for this match.
            </p>
          )}
        </section>

        {/* notifications */}
        <section style={cardStyle}>
          <h2 style={sectionTitleStyle}>Notifications</h2>
          {notifications.length === 0 ? (
            <p style={{ ...smallMuted, fontSize: "0.95rem" }}>
              No notifications yet – run the matching test to see what users
              would be told.
            </p>
          ) : (
            <ul style={listStyle}>
              {notifications.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
