const headers = {
    "api-key": "a08e767c-9244-44c9-8e82-dde8d7d5c900"
}

export const getTrack = (trackId: string) => {
  return fetch(
    "https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" +
      trackId,
    {
      headers: headers
    }
  ).then((res) => res.json());
};

export const getTracks = () => {
    return fetch(
            "https://musicfun.it-incubator.app/api/1.0/playlists/tracks?pageSize=5",
            {
                headers: headers
            }
        )
            .then((res) => res.json())
}
