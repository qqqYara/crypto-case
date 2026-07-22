import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { ThemeService } from '../../core/theme/theme.service';
import { WatchlistService } from '../../core/watchlist/watchlist.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly theme = inject(ThemeService);
  private readonly watchlist = inject(WatchlistService);

  readonly mode = this.theme.mode;
  readonly favoritesCount = this.watchlist.count;

  toggleTheme(): void {
    this.theme.toggle();
  }
}
