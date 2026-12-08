import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { palette, sprites, SpriteName } from './sprites';

/**
 * Renders a sprite from sprites.ts as a crisp inline SVG: one <path> per
 * color, with each horizontal run of same-colored pixels as one rectangle.
 */
@Component({
  selector: 'app-pixel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.viewBox]="'0 0 ' + size().w + ' ' + size().h"
      [attr.width]="size().w * scale()"
      [attr.height]="size().h * scale()"
      shape-rendering="crispEdges"
      aria-hidden="true"
    >
      @for (p of paths(); track p.fill) {
        <path [attr.d]="p.d" [attr.fill]="p.fill" />
      }
    </svg>
  `,
  styles: [`:host { display: inline-block; line-height: 0; flex-shrink: 0; } svg { display: block; }`],
})
export class PixelComponent {
  readonly name = input.required<SpriteName>();
  readonly scale = input(2);

  private readonly rows = computed<readonly string[]>(() => sprites[this.name()]);

  readonly size = computed(() => ({
    w: Math.max(...this.rows().map((r) => r.length)),
    h: this.rows().length,
  }));

  readonly paths = computed(() => {
    const byColor = new Map<string, string>();
    this.rows().forEach((row, y) => {
      for (let x = 0; x < row.length; ) {
        const fill = palette[row[x]];
        let end = x + 1;
        while (end < row.length && row[end] === row[x]) end++;
        if (fill) byColor.set(fill, (byColor.get(fill) ?? '') + `M${x} ${y}h${end - x}v1H${x}z`);
        x = end;
      }
    });
    return [...byColor].map(([fill, d]) => ({ fill, d }));
  });
}
