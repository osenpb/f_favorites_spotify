import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SpotifyService } from '../../services/spotify.service';
import { Item, Tracks } from '../../../interfaces/response-api-spotify.interface';
import { FavoriteSongRequest } from '../../../interfaces/favorite-song-request.interface';

@Component({
  selector: 'app-search-song',
  imports: [],
  templateUrl: './search-song.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchSongComponent {

   private spotifyService = inject(SpotifyService);

  searchQuery = signal<string>('');

  tracks = signal<Tracks | null>(null); // tracks es el formato de respuesta, no un array xseaca
  items = signal<Item[]>([]);

  isLoading = signal<boolean>(false);

  search() {

    if(this.isLoading()) return;

    this.isLoading.set(true);

    const songName = this.searchQuery();
    this.spotifyService.getSongBySearchName(songName).subscribe({
      next: (tracks: Tracks) => {
        console.log('Tracks:', tracks);
        this.tracks.set(tracks);
        this.items.set(tracks.items);
      },
      error: (err) => {
        console.error('Error en la búsqueda:', err);
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }

  saveSong(songId: string, songName: string) {
    const favoriteSongRequest: FavoriteSongRequest = {
      songId: songId,
      songName: songName
    };
    this.spotifyService.addSongToFavorites(favoriteSongRequest).subscribe({
      next: (resp) => {
        console.log('Song guardado:', resp);
        this.spotifyService.refreshFavoritesList()
      },
      error: (err) => {
        console.error('Error al guardar la canción:', err);
      }
    });
  }
}
