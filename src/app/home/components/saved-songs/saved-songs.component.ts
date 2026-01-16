import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Item, Tracks } from '../../../interfaces/response-api-spotify.interface';
import { SpotifyService } from '../../services/spotify.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-saved-songs',
  imports: [],
  templateUrl: './saved-songs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SavedSongs {

  private spotifyService = inject(SpotifyService);

  tracks = signal<Tracks|null>(null)


  favoriteSongsResource = rxResource({
    params: () => this.spotifyService.refreshFavorites(),
    stream: () => this.spotifyService.getSongsFromFavorites().pipe(tap(res => console.log(res)))
  });

  songs = computed(() => this.favoriteSongsResource.value() || []);


  deleteSongFromFavorites(songId: string) {
    this.spotifyService.deleteSongFromFavorites(songId).subscribe({
      next: () => {
        this.spotifyService.refreshFavoritesList();
      },
      error: (err) => {
        console.error('Error al eliminar la canción:', err);
      }
    });
  }
}
