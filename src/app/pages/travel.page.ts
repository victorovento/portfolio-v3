import { Component, computed, inject } from '@angular/core';
import { Place, travel } from '../config';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'app-travel-page',
  template: `
    @let c = t().travel;
    <h1>{{ t().nav.travel }}</h1>
    <p>{{ c.intro }}{{ t().punct.period === '。' ? '' : ' ' }}{{ c.summary(counts) }}</p>

    <h2>{{ c.unitedStates }}</h2>
    <p>{{ usStates() }}{{ t().punct.period }}</p>

    <h2>{{ c.mexico }}</h2>
    <ul>
      @for (p of travel.mexico; track p.region) {
        <li>{{ label(p) }}</li>
      }
    </ul>

    <h2>{{ c.canada }}</h2>
    <ul>
      @for (p of travel.canada; track p.region) {
        <li>{{ label(p) }}</li>
      }
    </ul>

    <h2>{{ c.caribbean }}</h2>
    <ul>
      @for (name of countries(); track name) {
        <li>{{ name }}</li>
      }
    </ul>
  `,
})
export class TravelPage {
  private readonly i18n = inject(I18n);
  readonly t = this.i18n.t;
  readonly travel = travel;
  readonly counts = {
    // US, Mexico and Canada plus the ones listed whole; Puerto Rico is a US territory.
    countries: 3 + travel.countries.filter((c) => c !== 'PR').length,
    usStates: travel.usStates.filter((s) => s !== 'District of Columbia').length,
    mxStates: travel.mexico.length,
    caProvinces: travel.canada.length,
  };

  /** Localized names, sorted the way readers of this language expect. */
  readonly usStates = computed(() => {
    const collator = new Intl.Collator(this.i18n.tag());
    return travel.usStates
      .map((s) => this.place(s))
      .sort(collator.compare)
      .join(this.t().punct.listSep);
  });

  readonly countries = computed(() => {
    const names = new Intl.DisplayNames([this.i18n.tag()], { type: 'region' });
    return travel.countries.map((code) => names.of(code) ?? code);
  });

  label(p: Place) {
    const region = this.place(p.region);
    if (!p.cities?.length) return region;
    const cities = p.cities.map((c) => this.place(c)).join(this.t().punct.listSep);
    // Skip the city when it has the same name as its state (Oaxaca, Oaxaca).
    return cities === region ? region : this.t().travel.withCities(region, cities);
  }

  private place(name: string) {
    return this.t().travel.places[name] ?? name;
  }
}
