import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';


@Component({
  selector: 'app-modal',
  templateUrl: './info-modal.html',
  styleUrls: ['./info-modal.css']
})
export class InfoModalComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<InfoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {name: any[]}
  ) { }

  ngOnInit() {    
  }

  closeModal() {
    this.dialogRef.close();
  }

}