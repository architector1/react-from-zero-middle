export type Attcahments = {
  url: string;
};

export type TrackAttributes = {
  title: string;
  attachments: Attcahments[];
};

export type Track = {
  id: string;
  attributes: TrackAttributes;
};

export type TrackDetailsAttributes = {
  title: string;
  lyrics: string;
  attachments: Attcahments[];
};

export type TrackDetailsResource = {
  id: string;
  attributes: TrackDetailsAttributes;
};