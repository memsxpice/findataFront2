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
  selector: 'app-expense',
  imports: [CurrencyPipe, 
    MatDatepickerModule, 
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule],
  templateUrl: './expense.html',
  styleUrl: './expense.css',
})
export class Expense implements OnInit {

  checkoutForm;
  dataOptionsP: any[]=[];
  dataOptionsS: any[]=[];
  dataOptionsA1: any[]=[];
  dataOptionsMSI: any[]=[];
  dataOptionsCC: any[]=[];
  dataLastE: any[]=[];
  isOn: boolean;
  dataStatus: any[]=[];


  constructor(
    private formBuilder: FormBuilder,
    private httpservService: HttpServiceService,
    public matDialog: MatDialog
  ) {
    this.checkoutForm = this.formBuilder.group({
      pconcept: '',
      sconcept: '',
      aconcept1: '',
      amount: '',
      paytype: '',
      date: '',
      msi: '',
      cc: '',
    });
    this.isOn = false;
  }

  ngOnInit() {

    // Get last 20 expenses to show in the Expense view
    this.httpservService.getLastRowsE()
      .subscribe(data => {
        this.dataLastE = data;
      })

    // Get form options for Primary Concept in Expenses tab
    this.httpservService.getOptionsP()
      .subscribe(data => {
        this.dataOptionsP = data;
      })

    // Get form options for Secondary Concept in Expenses tab
    this.httpservService.getOptionsS()
      .subscribe(data => {
        this.dataOptionsS = data;
      })

    // Get form options for Additional Concept 1 in Expenses tab
    this.httpservService.getOptionsA1()
      .subscribe(data => {
        this.dataOptionsA1 = data;
      })


    // Get form options for MSI in Expenses tab
    this.httpservService.getOptionsMSI()
      .subscribe(data => {
        this.dataOptionsMSI = data;
      })

    // Get form options for Credit Cards in Expenses tab
    this.httpservService.getOptionsCC()
      .subscribe(data => {
        this.dataOptionsCC = data;
      })

  }

  // Function called when the form is submitted
  onSubmit(expenseData: any) {

    // This service is called to insert the data when the form is submitted
    this.httpservService.insertData(expenseData)
      .subscribe(data => {
        this.dataStatus = data;

        // Call the modal when the callback is triggered
        const dialogRef = this.matDialog.open(InfoModalComponent, {
          data: { name: this.dataStatus },
        });

        // Call the last rows again to display the new row inserted
        this.httpservService.getLastRowsE()
          .subscribe(data => {
            this.dataLastE = data;
          })

      })

    this.checkoutForm.reset();
  }

  hideOptions(cash: any) {
    if (!cash) {
      this.isOn = false;
    } else {
      this.isOn = true;
    }

  }
}
