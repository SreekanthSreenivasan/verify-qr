import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LongPressDirective } from './long-press.directive';
import { TapDirective } from './tap.directive';
import { SwipeDirective } from './swipe.directive';
import { NumericOnlyDirective } from './numeric-only.directive';



@NgModule({
  declarations: [
    LongPressDirective,
    TapDirective,
    SwipeDirective,
    NumericOnlyDirective,

  ],
  imports: [
    CommonModule
  ],
  exports: [
    LongPressDirective,
    TapDirective,
    SwipeDirective
  ],
})
export class DirectivesModule { }
