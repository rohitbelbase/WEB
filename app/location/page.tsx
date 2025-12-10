"use client";

import { useEffect, useState } from "react";

// Hard-coded "other user" location (example: Newcastle city centre)
const OTHER_USER = {
  name: "Example user",
  latitude: 54.9783,
  longitude: -1.6178,
};

type Location = {
  latitude: number;
  longitude: number;
};

function distanceInKm(a: Location, b: Location): number {
  const R = 6371; // km
  const dLat = ((b.latitude - a.latitude) * Math.PI) / 180;
  const dLon = ((b.longitude - a.longitude) * Math.PI) / 180;
  const lat1 = (a.latitude * Math.PI) / 180;
  const lat2 = (b.latitude * Math.PI) / 180;

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  return R * c;
}

const kmToMiles = (km: number) => km * 0.621371;

export default function Home() {
  const [myLocation, setMyLocation] = useState<Location | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [distanceMiles, setDistanceMiles] = useState<number | null>(null);

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation is not supported in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        setMyLocation(loc);

        const km = distanceInKm(loc, {
          latitude: OTHER_USER.latitude,
          longitude: OTHER_USER.longitude,
        });
        setDistanceMiles(kmToMiles(km));
      },
      () => {
        setError("Location permission denied.");
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#c9f7d4",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <header
        style={{
          backgroundColor: "#00bcd4",
          color: "white",
          padding: "1rem 2rem",
          fontWeight: 700,
          fontSize: "1.3rem",
        }}
      >
        InterGen Skills – Geolocation Demo
      </header>

      <section style={{ padding: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>
          Nearby user distance
        </h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {!error && !myLocation && (
          <p>Getting your current location… please allow location access.</p>
        )}

        {myLocation && distanceMiles !== null && (
          <div
            style={{
              marginTop: "1rem",
              padding: "1.5rem",
              borderRadius: "1rem",
              background: "white",
              maxWidth: "400px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <p style={{ marginBottom: "0.5rem" }}>
              Your coordinates:
              <br />
              <strong>
                {myLocation.latitude.toFixed(4)},{" "}
                {myLocation.longitude.toFixed(4)}
              </strong>
            </p>
            <p style={{ marginBottom: "0.5rem" }}>
              Comparing to: <strong>{OTHER_USER.name}</strong>
            </p>
            <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>
              This user is{" "}
              <strong>{distanceMiles.toFixed(1)} miles away</strong>.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
