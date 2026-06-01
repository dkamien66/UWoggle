import HudButton from "../components/ui/HudButton";

export default function Leaderboard({onBack}) {

    return (
        <div className="screen">
              <div className="topBar">
                <HudButton variant="miniGhost" onClick={onBack} ariaLabel="Go back">
                  ← Back
                </HudButton>
              </div>

              <div>High Score</div>
              <div>Number of Games Played</div>

              <div>Most Wins</div>
              <div>Most Words</div>
              <div>Highest percentage of game completed</div>
              
        </div>
    );
}