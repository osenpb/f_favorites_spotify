export interface Tracks {
  items: Item[];
}

export interface Item {
  id:       string;
  album:    Album;
  artists:  Artist[];
  explicit: boolean;
  name:     string;
  type:     string;
}

export interface Album {
  images: Image[];
  name:   string;
}

export interface Image {
  url:    string;
  height: number;
  width:  number;
}

export interface Artist {
  href: string;
  id:   string;
  name: string;
  type: string;
}
