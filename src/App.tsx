import { useEffect, useState, type CSSProperties } from "react";
import "./App.css";

type Attcahments = {
  url: string;
};

type TrackAttributes = {
  title: string;
  attachments: Attcahments[];
};

type Track = {
  id: string;
  attributes: TrackAttributes;
};

type TrackDetailsAttributes = {
  title: string;
  lyrics: string;
  attachments: Attcahments[];
};

type TrackDetailsResource = {
  id: string;
  attributes: TrackDetailsAttributes;
};

export function App() {
  const [tracks, setTracks] = useState<Track[] | null>(null);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] =
    useState<TrackDetailsResource | null>(null);

  useEffect(() => {
    fetch(
      "https://musicfun.it-incubator.app/api/1.0/playlists/tracks?pageSize=5",
      {
        headers: {
          "api-key": "a08e767c-9244-44c9-8e82-dde8d7d5c900",
        },
      }
    )
      .then((res) => res.json())
      .then((json) => {
        setTracks(json.data);
      });
  }, []);

  const handleSelectTrack = (trackId: string) => {
    setSelectedTrackId(trackId);

    fetch(
      "https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" + trackId,
      {
        headers: {
          "api-key": "a08e767c-9244-44c9-8e82-dde8d7d5c900",
        },
      }
    )
      .then((res) => res.json())
      .then((json) => {
        setSelectedTrack(json.data);
      });
  };

  return (
    <>
      <h1>Musicfun Player</h1>
      {tracks === null && <span>Loading...</span>}
      {tracks?.length === 0 && <span>No tracks</span>}

      <ul>
        {tracks?.map((track) => {
          const style: CSSProperties = {};
          if (track.id === selectedTrackId) {
            style.border = "1px solid orange";
          }
          const handleClick = () => {
            handleSelectTrack(track.id);
          };
          return (
            <li style={style} key={track.id}>
              <div onClick={handleClick}>{track.attributes.title}</div>
              <audio controls src={track.attributes.attachments[0].url}></audio>
            </li>
          );
        })}
      </ul>

      <hr style={{ width: "100%" }} />
      <h2>Track Details</h2>
      {!selectedTrackId && <span>No selected track</span>}
      {selectedTrackId && !selectedTrack && <span>Loading...</span>}
      {selectedTrack && (
        <div>
          <h4>{selectedTrack.attributes.title}</h4>
          <p>{selectedTrack.attributes.lyrics}</p>
        </div>
      )}
      {selectedTrackId &&
        selectedTrack &&
        selectedTrack.id !== selectedTrackId && <span>Loading...</span>}
    </>
  );
}
