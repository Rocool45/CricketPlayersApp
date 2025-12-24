import { Component, OnInit } from '@angular/core';
import { CricketrsServiceService } from '../../service/cricketrs-service.service';
import { Iplayer } from '../../model/players';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { CricketrsFormComponent } from '../cricketrs-form/cricketrs-form.component';

@Component({
  selector: 'app-cricketer-dashboard',
  templateUrl: './cricketer-dashboard.component.html',
  styleUrls: ['./cricketer-dashboard.component.scss']
})
export class CricketerDashboardComponent implements OnInit {
playersArr : Array<Iplayer>= []
  constructor(
    private _CricketerSerivce : CricketrsServiceService,
    private MatDialogbox : MatDialog
  ) { }

  ngOnInit(): void {
      this.fetchallplay()
  }
   fetchallplay(){
    this._CricketerSerivce.fetchall().subscribe({
      next : res => this.playersArr = res
    })
  }

  onOpenForm(){
      let configObj = new MatDialogConfig;
      configObj.width = "500px";
      configObj.maxHeight = "90%";
      configObj.disableClose= true;
    this.MatDialogbox.open(CricketrsFormComponent,configObj)
  }
}
