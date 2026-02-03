import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState();

  function SingleEpisodeInfo() {
    if (!selectedEpisode) {
      return <p>Please select an episode to watch!</p>;
    }

    return (
      <section>
        <table>
          <tbody>
            <tr>
              <td id="selectedId">Episode {selectedEpisode.id}</td>
            </tr>
            <br />
            <tr>
              <td id="selectedTitle">{selectedEpisode.title}</td>
            </tr>
            <br />
            <tr>
              <td id="selectedDescription">{selectedEpisode.description}</td>
            </tr>
            <br />
            <tr>
              <td>
                <button>Watch Now</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    );
  }

  function EpisodeRoster() {
    const addToRow = (currItem) => {
      return (
        <tr className="rosterRow">
          <td key={currItem.id} onClick={() => setSelectedEpisode(currItem)}>
            {currItem.title}
          </td>
        </tr>
      );
    };

    return (
      <section>
        <h2>Episodes</h2>
        <table className="rosterTable">
          <tbody>{episodeList.map(addToRow)}</tbody>
        </table>
      </section>
    );
  }

  return (
    <section>
      <p>Dark Echoes</p>
      <section id="appSection">
        <EpisodeRoster></EpisodeRoster>
        <SingleEpisodeInfo></SingleEpisodeInfo>
      </section>
    </section>
  );
}
