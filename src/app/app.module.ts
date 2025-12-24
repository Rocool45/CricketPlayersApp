import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CricketrsFormComponent } from './shared/component/cricketrs-form/cricketrs-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PlayersCardComponent } from './shared/component/players-card/players-card.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { CricketerDashboardComponent } from './shared/component/cricketer-dashboard/cricketer-dashboard.component';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    CricketrsFormComponent,
    PlayersCardComponent,
    CricketerDashboardComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
