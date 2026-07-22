import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  imports: [],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly change = input<number | undefined>(undefined);

  readonly hasChange = computed(() => this.change() !== undefined);

  readonly changeLabel = computed(() => {
    const change = this.change();
    if (change === undefined) {
      return '';
    }
    const prefix = change >= 0 ? '+' : '';
    return `${prefix}${change.toFixed(2)}%`;
  });

  readonly changeClass = computed(() =>
    (this.change() ?? 0) >= 0
      ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400'
      : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400',
  );
}
