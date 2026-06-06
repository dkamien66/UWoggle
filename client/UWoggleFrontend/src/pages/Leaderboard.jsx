import { useEffect, useState } from "react";
import HudButton from "../components/ui/HudButton";
import PointIcon from "../components/ui/PointIcon";
import { getLeaderboardByHighScore } from "../services/api.js";

function formatRank(rank) {
  if (rank === 1) return "1st";
  if (rank === 2) return "2nd";
  if (rank === 3) return "3rd";
  return `${rank}th`;
}

export default function Leaderboard({ onBack }) {
  const [highScoreEntries, setHighScoreEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadLeaderboardByHighScore() {
      setLoading(true);
      setError(null);

      try {
        const response = await getLeaderboardByHighScore();
        if (cancelled) return;

        if (!response.ok) {
          setHighScoreEntries([]);
          setError("Could not load the leaderboard. Please try again.");
          return;
        }

        setHighScoreEntries(Array.isArray(response.data) ? response.data : []);
      } catch {
        if (!cancelled) {
          setHighScoreEntries([]);
          setError("Could not load the leaderboard. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadLeaderboardByHighScore();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="screen">
      <div className="topBar">
        <HudButton variant="miniGhost" onClick={onBack} ariaLabel="Go back">
          ← Back
        </HudButton>
      </div>

      <div className="centerStack">
        <div className="pageTitle">Leaderboard</div>
        <div className="pageSubtitle">Top players ranked by highest score in a game</div>

        <div className="hintCard leaderboardPanel">
          <div className="hintTitle">High Score</div>

          {loading ? (
            <ul className="hintList">
              <li>Loading leaderboard...</li>
            </ul>
          ) : error ? (
            <ul className="hintList">
              <li>{error}</li>
            </ul>
          ) : highScoreEntries.length === 0 ? (
            <ul className="hintList">
              <li>No scores recorded yet. Play a game to claim the top spot.</li>
            </ul>
          ) : (
            <ol className="leaderboardList" aria-label="High score leaderboard">
              {highScoreEntries.map((entry, index) => {
                const rank = index + 1;
                const rankClass =
                  rank === 1 ? "leaderboardRank--gold" : rank === 2 ? "leaderboardRank--silver" : rank === 3 ? "leaderboardRank--bronze" : "";

                return (
                  <li
                    key={entry.user_id ?? `${entry.username}-${index}`}
                    className={`leaderboardRow${rank <= 3 ? " leaderboardRow--featured" : ""}`}
                  >
                    <span className={`leaderboardRank ${rankClass}`} aria-label={`Rank ${rank}`}>
                      {formatRank(rank)}
                    </span>
                    <span className="leaderboardUsername">{entry.username}</span>
                    <span className="leaderboardPoints" aria-label={`${entry.high_score ?? 0} points`}>
                      <PointIcon size={15} />
                      <span className="leaderboardPoints__value">{entry.high_score ?? 0}</span>
                      <span className="leaderboardPoints__label">pts</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

      </div>
    </div>
  );
}
