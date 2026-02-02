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
            <tr className="infoRow">
              <td>Episode: {selectedEpisode.id}</td>
            </tr>
            <br />
            <tr className="infoRow">
              <td>{selectedEpisode.title}</td>
            </tr>
            <br />
            <tr className="infoRow">
              <td>{selectedEpisode.description}</td>
            </tr>
            <br />
            <tr className="infoRow">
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
        <table>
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
