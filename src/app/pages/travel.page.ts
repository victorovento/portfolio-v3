import { Component } from '@angular/core';
import { Place, travel } from '../config';

@Component({
  selector: 'app-travel-page',
  template: `
    <h1>Travel</h1>
    <p>
      Places I've been. Born in Cuba, living in Melbourne, Florida.
      So far: {{ countryCount }} countries, {{ usCount }} of 50 US states plus DC,
      {{ travel.mexico.length }} of 32 Mexican states and {{ travel.canada.length }} of 13 Canadian provinces.
    </p>

    <h2>United States</h2>
    <p>{{ usStates.join(', ') }}.</p>

    <h2>Mexico</h2>
    <ul>
      @for (p of travel.mexico; track p.region) {
        <li>{{ label(p) }}</li>
      }
    </ul>

    <h2>Canada</h2>
    <ul>
      @for (p of travel.canada; track p.region) {
        <li>{{ label(p) }}</li>
      }
    </ul>

    <h2>Caribbean and Central America</h2>
    <ul>
      @for (c of travel.countries; track c) {
        <li>{{ c }}</li>
      }
    </ul>
  `,
})
export class TravelPage {
  readonly travel = travel;
  readonly usStates = [...travel.usStates].sort();
  readonly usCount = travel.usStates.filter((s) => s !== 'District of Columbia').length;
  // US, Mexico and Canada plus the ones listed whole; Puerto Rico is a US territory.
  readonly countryCount = 3 + travel.countries.filter((c) => c !== 'Puerto Rico').length;

  label(p: Place) {
    return p.cities?.length ? `${p.region} (${p.cities.join(', ')})` : p.region;
  }
}
