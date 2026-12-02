import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  templateUrl: './control-flow.component.html',
  standalone: true,
  styles: [],
  imports: [CommonModule],
})
export default class ControlFlowComponent {
  public showContent = signal(false);

  public toggleContent() {
    this.showContent.update((value) => !value);
  }
}
