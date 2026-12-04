import { Component } from '@angular/core';
import { MODE } from 'cond-pkg/mode';
import { MODULE } from 'cond-pkg/module';

@Component({
  selector: 'app-root',
  template: '<p id="value">{{ value }}</p>',
})
export class App {
  protected readonly value = `${MODE} ${MODULE}`;
}
