import { Directive, HostListener } from '@angular/core';

@Directive({
    selector: '[appNumericOnly]',
    standalone: false
})
export class NumericOnlyDirective {
  private regex: RegExp = new RegExp(/^[0-9]*$/);
  private specialKeys: Array<string> = ['Backspace', 'Tab', 'End', 'Home'];

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    // Allow Backspace, tab, end, and home keys
    if (this.specialKeys.indexOf(event.key) !== -1) {
      return;
    }
    // Do not allow non-numeric characters
    if (!String(event.key).match(this.regex)) {
      event.preventDefault();
    }
  }
}
