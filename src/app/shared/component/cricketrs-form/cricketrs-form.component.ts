import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CricketrsServiceService } from '../../service/cricketrs-service.service';
import { UuidService } from '../../service/uuid.service';
import { Iplayer } from '../../model/players';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-cricketrs-form',
  templateUrl: './cricketrs-form.component.html',
  styleUrls: ['./cricketrs-form.component.scss']
})
export class CricketrsFormComponent implements OnInit {
  data!:Iplayer
  @ViewChild("playersForm") playersForm !: NgForm
  isInEditMode :boolean = false;
  constructor(
    private matdialogRef : MatDialogRef<CricketrsFormComponent>,
    private _cricketerService : CricketrsServiceService,
    private UuidService : UuidService,
    private _Snackbar : SnackbarService,
    @Inject(MAT_DIALOG_DATA)  res : Iplayer
  ) { 
    this.data = res
  }

  ngOnInit(): void {
    this.PatchObj()
  }
  PatchObj(){
   if(this.data){
     this.isInEditMode = true
   setTimeout(()=>{
     this.playersForm.form.patchValue(this.data)
   },0)
   }
  }

  OnSubmit(){
   if(this.playersForm.valid&&this.playersForm.dirty){
     let Obj :Iplayer = {...this.playersForm.value,id:this.UuidService.uuid()}
    this._cricketerService.CreatePlayer(Obj)
    .subscribe({
      next : res=>{
          this.matdialogRef.close()
           this._Snackbar.openSnackBar(`Player ${res.name} is Added Successfully`)
      }
    })
   }
    }

    onUpdatePlayer(){
      if(this.playersForm.valid){
        let update_obj = {...this.playersForm.value,id:this.data.id}
        this._cricketerService.Updateplayer(update_obj)
        .subscribe({
          next : res=>{
            this._Snackbar.openSnackBar(`Player ${res.name} is Updated Successfully`)
            this.isInEditMode = false
            this.matdialogRef.close()
          }
        })
      }
    }

    onclose(){
      this.matdialogRef.close()
    }
}
