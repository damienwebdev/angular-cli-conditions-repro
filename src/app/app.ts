import { Component } from '@angular/core';
import { VALUE, customOnly } from 'cond-pkg';

@Component({
  selector: 'app-root',
  template: '<p id="value">{{ value }}</p>',
})
export class App {
  protected readonly value = `${VALUE} ${customOnly}`;
}
