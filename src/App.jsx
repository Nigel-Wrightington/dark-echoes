import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  //create your state variables for episodes and selected episodes
  const [episodes] = useState(episodeList); //this is setting an array of episodes up as a state variable we can update with our list. useState now holds the properties of episodeList and transfers them over to [episodes]
  const [selectedEpisode, setSelectedEpisode] = useState(); //

  //DETAILS OF THE SELECTED EPISODE//
  function EpisodeDetails() {
    if (!selectedEpisode) {
      //if the episode is not selected..
      return (
        //we always need to return something when we build component functions. This is where we can build some HTML elements
        <section className="details">
          <h2>Episode Details!</h2>
          <p>Select an episode!</p>
        </section>
      );
    }

    return (
      //if the above does get selected, then we can display the following using the selectedEpisode and its passed in properties which match episodeList
      <section className="details">
        <h2>Episode: {selectedEpisode.id}</h2>
        <h3>{selectedEpisode.title}</h3>
        <p>{selectedEpisode.description}</p>
        <button>Watch Now!</button>
      </section>
    );
  }

  //now we need a component function that displays the list of episodes to click on
  // className={selectedEpisode?.id === episode.id ? "selected" : ""}> ---THIS CODE IS CLASS ASSIGNMENT. THE ? KEEPS THE CODE FROM RETURNING AN ERROR IF THE VALUE OF selectedEpisode.id is null or undefined. If it does return a value, it compares it to the id of episode. If they match, the value returns true and the className "selected" will be assigned to it. If it is false, it will not be assigned the class.
  //episodes holds the properties of episodeList, we then map them to our parameter episode and for every element in the array it runs through, it will create a list item with the special key and property values. This is called dynamic assignment of properties.
  function EpisodeList() {
    return (
      <section className="episodes">
        <h2>Episodes</h2>
        <ul>
          {episodes.map((episode) => (
            <li
              key={episode.id}
              onClick={() => setSelectedEpisode(episode)}
              className={selectedEpisode?.id === episode.id ? "selected" : ""}
            >
              {episode.title}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <EpisodeList></EpisodeList>
        <EpisodeDetails></EpisodeDetails>
      </main>
    </>
  );
}
