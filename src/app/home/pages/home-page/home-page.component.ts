import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SvgSpotifyOrange } from "../../../components/svg-spotify-orange/svg-spotify-orange.component";
import { SearchSongComponent } from "../../components/search-song/search-song.component";
import { SavedSongs } from "../../components/saved-songs/saved-songs.component";
import { AuthService } from '../../../auth/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page.component',
  imports: [SvgSpotifyOrange, SearchSongComponent, SavedSongs],
  template: `
  <div class="min-h-screen p-4 sm:p-6 lg:p-8 text-white font-sans
            bg-linear-to-b from-gray-900 via-gray-800 to-orange-700">


  <h1 class="text-3xl font-bold text-center">Favoritos Spotify</h1>

  <div class="flex justify-center mt-2">
    <app-svg-spotify-orange />
  </div>

  <p class="mt-4 mb-8 text-center text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
    Busca canciones en Spotify y guárdalas en tu lista personal de favoritos para
    acceder a ellas fácilmente cuando las necesites.
  </p>

  <!-- Barra superior: usuario -->
  <div class="flex justify-end items-center mb-8 max-w-6xl mx-auto">
    <div class="flex items-center gap-3 bg-black/20 p-2 rounded-full backdrop-blur-sm">
      <div class="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10">
        <div class="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-[10px] font-bold">
          U
        </div>
        <span class="text-xs sm:text-sm font-medium">
          {{ user()?.username || 'Usuario no autenticado' }}
        </span>
      </div>

      <button
        (click)="logoutFromApp()"
        class="bg-amber-500 hover:bg-amber-600 text-black text-xs sm:text-sm font-bold py-1.5 px-4 rounded-full transition-all cursor-pointer">
        Cerrar sesión
      </button>
    </div>
  </div>

  <!-- Contenido principal -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
    <app-search-song />
    <app-saved-songs />
  </div>

  <div class="mt-12 max-w-4xl mx-auto">
  <div
    class="bg-black/30 border border-amber-500/40 text-amber-100
           rounded-lg p-4 text-xs sm:text-sm text-center backdrop-blur-sm">
    En caso de que el buscador no muestre canciones después de un máximo de 10 segundos,
    considera reiniciar la aplicación o cerrar sesión y volver a ingresar :D 
  </div>
</div>


</div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {

  private authService = inject(AuthService);

  router = inject(Router);

  user = this.authService.user;

  logoutFromApp() {
    this.authService.logout();
    this.router.navigate(['auth/login']);

  }

}
