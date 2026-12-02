import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidemenuComponent } from '../shared/sidemenu/sidemenu.component';

@Component({
  templateUrl: './dashboard.component.html',
  standalone: true,
  imports: [RouterModule, SidemenuComponent],
  styles: [],
})
export default class DashboardComponent {}
