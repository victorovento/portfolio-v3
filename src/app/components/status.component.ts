import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { status } from '../config';
import { LastfmService } from '../services/lastfm.service';
import { snapshot } from '../services/snapshot';

const TZ = 'America/New_York';
const REFILLS = [8, 14]; // coffee o'clock, local time
const DRAIN_PER_HOUR = 18; // % per hour

interface Activity {
  text: string;
  led: 'green' | 'yellow' | 'red' | 'grey';
}

/** Hour (with fraction) and weekday in Melbourne, FL. */
function localTime(now: number) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ,
    hour: 'numeric',
    minute: 'numeric',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(new Date(now));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const weekend = get('weekday') === 'Sat' || get('weekday') === 'Sun';
  return { hour: Number(get('hour')) + Number(get('minute')) / 60, weekend };
}

/** A guess based on the time of day. It's a joke, not a tracker. */
function guess(hour: number, weekend: boolean): Activity {
  if (hour < 7) return { text: 'asleep (probably dreaming in TypeScript)', led: 'grey' };
  if (hour < 9) return { text: 'making coffee', led: 'yellow' };
  if (weekend) {
    if (hour < 19) return { text: 'weekend mode: out and about', led: 'yellow' };
    return { text: 'gaming or blasting metal', led: 'green' };
  }
  if (hour < 12) return { text: 'writing code at work', led: 'red' };
  if (hour < 13) return { text: 'lunch break', led: 'yellow' };
  if (hour < 17.5) return { text: 'writing code at work', led: 'red' };
  if (hour < 19) return { text: 'off work, recharging', led: 'yellow' };
  if (hour < 23.5) return { text: 'gaming or blasting metal', led: 'green' };
  return { text: 'about to sleep (one more episode)', led: 'grey' };
}

function ago(iso: string, now: number) {
  const days = Math.floor((now - Date.parse(iso)) / 864e5);
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

@Component({
  selector: 'app-status',
  template: `
    <section class="box">
      <div class="box-title">status <span class="led" [class]="activity().led" aria-hidden="true"></span></div>
      <dl class="box-body status">
        <dt>probably</dt>
        <dd class="probably">{{ activity().text }}</dd>

        <dt>coffee level</dt>
        <dd class="coffee">
          <span class="meter" role="meter" aria-valuemin="0" aria-valuemax="100" [attr.aria-valuenow]="coffee()" [attr.aria-label]="'Coffee level ' + coffee() + '%'">
            @for (c of cells; track c) {
              <i [class.full]="coffee() >= (c + 1) * 10"></i>
            }
          </span>
          <button type="button" class="refill" (click)="refill()" title="Buy me a coffee (virtually)">
            {{ coffee() === 100 && refilledAt() ? 'thanks!' : 'refill' }}
          </button>
        </dd>

        <dt>feeling</dt>
        <dd>{{ status.feeling }}</dd>

        <dt>listening to</dt>
        @if (fm.nowPlaying(); as t) {
          <dd><span class="live">♪</span> <a [href]="t.url" target="_blank" rel="noopener">{{ t.name }}</a> - {{ t.artist }}</dd>
        } @else {
          <dd>{{ status.listening }}</dd>
        }

        @if (lastPlayed(); as g) {
          <dt>last played</dt>
          <dd>{{ g.name }} <span class="mini">({{ g.progress }}% trophies)</span></dd>
        }

        @if (lastPush(); as r) {
          <dt>last push</dt>
          <dd>
            <a [href]="r.url" target="_blank" rel="noopener">{{ r.name }}</a>
            <span class="mini">· {{ r.when }}</span>
          </dd>
        }

        <dt>working on</dt>
        <dd>{{ status.workingOn }}</dd>

        <dt>reading</dt>
        <dd>{{ status.reading }}</dd>

        <dd class="updated">updated {{ status.updated }} · <span title="Times are Melbourne, FL">{{ clock() }} ET</span></dd>
      </dl>
    </section>
  `,
  styles: [`
    .status { font-size: 11px; }
    dt {
      color: var(--red);
      font-weight: bold;
    }
    dd { margin-bottom: 4px; }
    .probably { color: #fff; }
    .led {
      width: 8px;
      height: 8px;
      border: 1px solid #000;
      box-shadow: 0 0 6px currentColor;
      &.green { background: #6f6; color: #6f6; }
      &.yellow { background: var(--yellow); color: var(--yellow); }
      &.red { background: #ff5a52; color: #ff5a52; animation: blink 1.4s steps(1) infinite; }
      &.grey { background: #666; color: transparent; }
    }
    .coffee {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .meter {
      display: inline-flex;
      gap: 1px;
      padding: 2px;
      background: #000;
      border: 1px solid #333;
      i {
        width: 6px;
        height: 9px;
        background: #1a1a1a;
        &.full { background: #8d6e63; box-shadow: inset 0 2px 0 #bcaaa4; }
      }
    }
    .refill {
      font-family: var(--pixel);
      font-size: 6px;
      color: var(--text);
      background: #1a0606;
      border: 1px solid var(--red-dark);
      padding: 3px 4px;
      cursor: pointer;
      &:hover { border-color: var(--red); color: #fff; }
    }
    .live { color: var(--red); animation: blink 1.2s steps(1) infinite; }
    .mini { font-size: 10px; color: var(--text-muted); }
    .updated {
      color: var(--text-muted);
      font-size: 10px;
      font-style: italic;
      margin-top: 6px;
    }
  `],
})
export class StatusComponent {
  readonly status = status;
  readonly fm = inject(LastfmService);
  readonly cells = Array.from({ length: 10 }, (_, i) => i);

  /** Ticks every minute in the browser; fixed at build time when prerendering. */
  private readonly now = signal(Date.now());
  readonly refilledAt = signal<number | null>(null);

  private readonly psn = snapshot<{ recent: { name: string; progress: number }[] }>('assets/psn.json');
  private readonly github = snapshot<{ recentRepos: { name: string; url: string; pushedAt: string }[] }>('assets/github.json');

  readonly activity = computed(() => {
    const { hour, weekend } = localTime(this.now());
    return guess(hour, weekend);
  });

  readonly coffee = computed(() => {
    const now = this.now();
    const refilled = this.refilledAt();
    if (refilled && now - refilled < 36e5) return Math.max(0, Math.round(100 - ((now - refilled) / 36e5) * DRAIN_PER_HOUR));
    const { hour } = localTime(now);
    const last = [...REFILLS].reverse().find((h) => hour >= h);
    if (last === undefined) return 0; // before the first cup
    return Math.max(0, Math.round(100 - (hour - last) * DRAIN_PER_HOUR));
  });

  readonly clock = computed(() =>
    new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(new Date(this.now())),
  );

  readonly lastPlayed = computed(() => this.psn()?.recent?.[0] ?? null);

  readonly lastPush = computed(() => {
    const r = this.github()?.recentRepos?.[0];
    return r ? { name: r.name, url: r.url, when: ago(r.pushedAt, this.now()) } : null;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.now.set(Date.now());
      this.fm.start();
      const t = setInterval(() => this.now.set(Date.now()), 60_000);
      destroyRef.onDestroy(() => clearInterval(t));
    });
  }

  refill() {
    this.refilledAt.set(Date.now());
    this.now.set(Date.now());
  }
}
