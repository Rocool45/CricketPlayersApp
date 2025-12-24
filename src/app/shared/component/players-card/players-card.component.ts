import { Component, Input, OnInit } from '@angular/core';
import { CricketrsServiceService } from '../../service/cricketrs-service.service';
import { Iplayer } from '../../model/players';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { CricketrsFormComponent } from '../cricketrs-form/cricketrs-form.component';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-players-card',
  templateUrl: './players-card.component.html',
  styleUrls: ['./players-card.component.scss']
})
export class PlayersCardComponent implements OnInit {
    @Input() playerobj !:Iplayer 
  constructor(
    private _playersServie : CricketrsServiceService,
    private _matDialogbox : MatDialog,
    private _Snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }
 
  onEdit(playobj:Iplayer){
      let configObj = new MatDialogConfig;
      configObj.disableClose =true;
      configObj.width = "500px";
      configObj.maxHeight = "90%";
      configObj.data =playobj
    let matdialogRef =this._matDialogbox.open(CricketrsFormComponent,configObj)
  }

  removeplay(id:string){
    let configobj = new MatDialogConfig
      configobj.width = "400px";
      configobj.maxHeight = "90%";
      configobj.disableClose = true;
      configobj.data = "Are You Sure, You Want To Remove This Player"
   let matdialogRef=  this._matDialogbox.open(GetConfirmComponent,configobj)

    matdialogRef.afterClosed()
    .subscribe({
      next : res=>{
        if(res){
          this._playersServie.RemovePlayer(id)
          .subscribe({
            next:res=>{
                this._Snackbar.openSnackBar(`Player is Removed With Id ${res} Successfully`)
            },
            error : err=>console.log(err)
            
          })
        }
      },
       error : err=>console.log(err)
    })
  }
}
