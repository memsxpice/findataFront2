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
  selector: 'app-income-data',
  imports: [CurrencyPipe, 
    MatDatepickerModule, 
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule],
  templateUrl: './income.html',
  styleUrls: ['./income.css']
})

export class Income implements OnInit {

  checkoutForm;
  dataOptionsPi: any[]=[];
  dataOptionsSi: any[]=[];
  dataLastI: any[]=[];
  dataStatus: any[]=[];


  constructor(
    private formBuilder: FormBuilder,
    private httpservService: HttpServiceService,
    public matDialog: MatDialog
  ) {
    this.checkoutForm = this.formBuilder.group({
      pconcept: '',
      sconcept: '',
      amount: '',
      paytype: '',
      date: '',
      date2: '',
      msi: '',
      cc: '',
    });
  }

  ngOnInit() {

    // Get the last rows of data to display in the Income main page
    this.httpservService.getLastRowsI()
      .subscribe(data => {
        this.dataLastI = data;
      })


    // Get form options for Primary Concept in Income tab
    this.httpservService.getOptionsPi()
      .subscribe(data => {
        this.dataOptionsPi = data;
      })

    // Get form options for Secondary Concept in Income tab
    this.httpservService.getOptionsSi()
      .subscribe(data => {
        this.dataOptionsSi = data;
      })
  }

  // Function called when the form is submitted
  onSubmitIncome(IncomeData: any= '') {


    console.log(IncomeData);
    
    // This service is called to insert the data when the form is submitted
    this.httpservService.insertDataIncome(IncomeData)
      .subscribe(data => {
        this.dataStatus = data;
        
        // Call the modal when the callback is triggered
        const dialogRef = this.matDialog.open(InfoModalComponent, {
          data: { name: this.dataStatus },
        });
        
        // Call the last rows again to display the new row inserted
        this.httpservService.getLastRowsI()
          .subscribe(data => {
            this.dataLastI = data;
          })

      })

    // Reset the form
    this.checkoutForm.reset();
  }


}
