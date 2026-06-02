import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(private matsnackkbar : MatSnackBar) { }
  opensnackbar(msg : string){
    this.matsnackkbar.open(msg , "close",{
      duration : 3000,
      horizontalPosition : 'left',
      verticalPosition : 'top'
      
    })
  }
}
