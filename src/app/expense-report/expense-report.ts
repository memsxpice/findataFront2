import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { HttpServiceService } from '../http';
import { MatDialog } from '@angular/material/dialog';
import { InfoModalComponent } from '../info-modal/info-modal';
import { CurrencyPipe } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-report',
  imports: [CurrencyPipe, 
    MatDatepickerModule, 
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule],
  templateUrl: './expense-report.html',
  styleUrls: ['./expense-report.css']
})
export class ExpenseReport implements OnInit {

  dataExpRep: any[]=[];

  constructor(
        private httpservService: HttpServiceService,
  ) { }

  ngOnInit() {

    // Get the last rows of data to display in the Income main page
    this.httpservService.getExpAnl()
      .subscribe(data => {
        this.dataExpRep = data;
      })
  }

}
