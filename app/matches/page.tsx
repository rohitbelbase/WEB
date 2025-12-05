"use client";

import { useEffect, useState } from "react";

type MatchUser = {
  id: number;
  name: string;
  distanceKm: number;
};

const CURRENT_USER_ID = 1; // TODO: replace with real logged-in user id
const kmToMiles = (km: number) => km * 0.621371;

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchUser[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          // 1) send our location to the backend
          await fetch("/api/location", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: CURRENT_USER_ID,
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
            }),
          });

          // 2) load other users with distance
          loadMatches();
        } catch {
          setError("Failed to save location");
        }
      },
      () => setError("Location permission denied")
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadMatches() {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/matches?userId=${CURRENT_USER_ID}&maxDistanceKm=20`
      );
      const data = await res.json();
      if (!data.success) setError(data.message);
      else setMatches(data.matches);
    } catch {
      setError("Failed to load distance to other users");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Nearby users</h1>

      {error && <p className="text-red-500">{error}</p>}
      {loading && <p>Loading your location and distances...</p>}

      {matches.map((m) => (
        <div
          key={m.id}
          className="border rounded-xl p-3 flex items-center justify-between"
        >
          <div>
            <p className="font-semibold">{m.name}</p>
            <p className="text-sm text-gray-500">

              This user is {kmToMiles(m.distanceKm).toFixed(1)} miles away
            </p>
          </div>
        </div>
      ))}

      {!loading && matches.length === 0 && !error && (
        <p>No nearby users to show yet.</p>
      )}
    </main>
  );
}
