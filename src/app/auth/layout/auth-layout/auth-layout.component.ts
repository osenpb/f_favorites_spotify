import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SvgSpotifyOrange } from "../../../components/svg-spotify-orange/svg-spotify-orange.component";

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, SvgSpotifyOrange],
  templateUrl: './auth-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLayoutComponent { }
