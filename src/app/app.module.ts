import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import DashboardComponent from './dashboard/dashboard.component';
import ChangeDetectionComponent from './dashboard/pages/change-detection/change-detection.component';
import ControlFlowComponent from './dashboard/pages/control-flow/control-flow.component';
import DeferOptionsComponent from './dashboard/pages/defer-options/defer-options.component';
import DeferViewsComponent from './dashboard/pages/defer-views/defer-views.component';
import UserComponent from './dashboard/pages/user/user.component';
import UsersComponent from './dashboard/pages/users/users.component';
import ViewTransitionComponent from './dashboard/pages/view-transition/view-transition.component';
import { HeavyLoadersSlowComponent } from './shared/heavy-loaders/heavy-loaders-slow.component';
import { SidemenuComponent } from './shared/sidemenu/sidemenu.component';
import { TitleComponent } from './shared/title/title.component';

@NgModule({
  declarations: [
    AppComponent,
    ChangeDetectionComponent,
    DeferOptionsComponent,
    DeferViewsComponent,
    UserComponent,
    UsersComponent,
    ViewTransitionComponent,
    HeavyLoadersSlowComponent,
    SidemenuComponent,
    TitleComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
