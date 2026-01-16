import { FavoriteSongRequest } from '../../interfaces/favorite-song-request.interface';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Tracks } from '../../interfaces/response-api-spotify.interface';
import { Song } from '../../interfaces/song.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {

  private readonly API_URL = `${environment.apiUrl}/spotify`;
  private http = inject(HttpClient);

  refreshFavorites = signal(0);

  refreshFavoritesList() {
    this.refreshFavorites.update((n) => n + 1);
  }

  getSongBySearchName(songName: string) {
    return this.http.post<Tracks>(`${this.API_URL}/search`, songName);
  }

  addSongToFavorites(favoritesSongRequest: FavoriteSongRequest) {
    return this.http.post(`${this.API_URL}/favorites/add`, favoritesSongRequest);
  }

  deleteSongFromFavorites(songId: string) {
    return this.http.delete(`${this.API_URL}/favorites/remove`, {
      body: songId,
    });
  }
  getSongsFromFavorites() {
    return this.http.get<Song[]>(`${this.API_URL}/favorites/list`);
  }



}
