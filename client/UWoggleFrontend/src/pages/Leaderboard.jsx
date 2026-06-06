import { useEffect, useState } from "react";
import HudButton from "../components/ui/HudButton";
import GamesPlayedIcon from "../components/ui/GamesPlayedIcon";
import PointIcon from "../components/ui/PointIcon";
import { getLeaderboardByHighScore, getLeaderboardByGamesPlayed } from "../services/api.js";

function formatRank(rank) {
  if (rank === 1) return "1st";
  if (rank === 2) return "2nd";
  if (rank === 3) return "3rd";
  return `${rank}th`;
}

export default function Leaderboard({ onBack }) {
  const [highScoreEntries, setHighScoreEntries] = useState([]);
  const [loadingHighScoreEntries, setLoadingHighScoreEntries] = useState(true);
  const [highScoreError, setHighScoreError] = useState(null);
  const [gamesPlayedEntries, setGamesPlayedEntries] = useState([]);
  const [loadingGamesPlayedEntries, setLoadingGamesPlayedEntries] = useState(true);
  const [gamesPlayedError, setGamesPlayedError] = useState(null);


  useEffect(() => {
    let cancelled = false;

    async function loadLeaderboardByHighScore() {
      setLoadingHighScoreEntries(true);
      setHighScoreError(null);

      try {
        const response = await getLeaderboardByHighScore();
        if (cancelled) return;

        if (!response.ok) {
          setHighScoreEntries([]);
          setHighScoreError("Could not load the high score leaderboard. Please try again.");
          return;
        }

        setHighScoreEntries(Array.isArray(response.data) ? response.data : []);
      } catch {
        if (!cancelled) {
          setHighScoreEntries([]);
          setHighScoreError("Could not load the high score leaderboard. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoadingHighScoreEntries(false);
        }
      }
    }

    loadLeaderboardByHighScore();

    async function loadLeaderboardByGamesPlayed() {
      setLoadingGamesPlayedEntries(true);
      setGamesPlayedError(null);

      try {
        const response = await getLeaderboardByGamesPlayed();
        if (cancelled) return;

        if (!response.ok) {
          setGamesPlayedEntries([]);
          setGamesPlayedError("Could not load the games played leaderboard. Please try again.");
          return;
        }

        setGamesPlayedEntries(Array.isArray(response.data) ? response.data : []);
      } catch {
        if (!cancelled) {
          setGamesPlayedEntries([]);
          setGamesPlayedError("Could not load the games played leaderboard. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoadingGamesPlayedEntries(false);
        }
      }
    }

    loadLeaderboardByGamesPlayed();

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

          {loadingHighScoreEntries ? (
            <ul className="hintList">
              <li>Loading high score leaderboard...</li>
            </ul>
          ) : highScoreError ? (
            <ul className="hintList">
              <li>{highScoreError}</li>
            </ul>
          ) : highScoreEntries.length === 0 ? (
            <ul className="hintList">
              <li>No high scores recorded yet. Play a game to claim the top spot.</li>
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


        <div className="pageSubtitle">Top players ranked by most games played</div>
        
        <div className="hintCard leaderboardPanel">
          <div className="hintTitle">Games Played</div>

          {loadingGamesPlayedEntries ? (
            <ul className="hintList">
              <li>Loading games played leaderboard...</li>
            </ul>
          ) : gamesPlayedError ? (
            <ul className="hintList">
              <li>{gamesPlayedError}</li>
            </ul>
          ) : gamesPlayedEntries.length === 0 ? (
            <ul className="hintList">
              <li>No users yet. Play a game to claim the top spot.</li>
            </ul>
          ) : (
            <ol className="leaderboardList" aria-label="Games played leaderboard">
              {gamesPlayedEntries.map((entry, index) => {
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
                    <span className="leaderboardPoints" aria-label={`${entry.number_of_games_played ?? 0} games played`}>
                      <GamesPlayedIcon size={15} />
                      <span className="leaderboardPoints__value">{entry.number_of_games_played ?? 0}</span>
                      <span className="leaderboardPoints__label">games</span>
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
