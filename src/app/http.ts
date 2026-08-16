import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InsertExpense } from './insertData';
import { environment } from './../environments/env';

@Injectable({
  providedIn: 'root'
})


export class HttpServiceService {

  apiUrl = environment.apiUrl;


  constructor(private _http: HttpClient) { }

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }

  getData(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/select', '');
  }


  insertEvent(row: InsertExpense): Observable<any> {
    const body = JSON.stringify(row)
    console.log(body);
    return this._http.post<any>(this.apiUrl + '/insertEvent', body, this.httpOptions);
  }

  insertData(row: InsertExpense): Observable<any> {
    //const headers = {'Content-Type':'application/json'}
    const body = JSON.stringify(row)
    console.log(body);

    return this._http.post<any>(this.apiUrl + '/insert', body, this.httpOptions);
  }

  insertDataIncome(row: InsertExpense): Observable<any> {
    //const headers = {'Content-Type':'application/json'}
    const body = JSON.stringify(row)
    console.log(body);

    return this._http.post<any>(this.apiUrl + '/insertIncome', body, this.httpOptions);
  }

  insertDataBody(row: InsertExpense): Observable<any> {
    //const headers = {'Content-Type':'application/json'}
    const body = JSON.stringify(row)
    console.log(body);

    return this._http.post<any>(this.apiUrl + '/insertBody', body, this.httpOptions);
  }

  insertDataMarket(row: InsertExpense): Observable<any> {
    //const headers = {'Content-Type':'application/json'}
    const body = JSON.stringify(row)
    console.log(body);

    return this._http.post<any>(this.apiUrl + '/insertMarket', body, this.httpOptions);
  }


  insertDataRecepies(row: InsertExpense): Observable<any> {
    //const headers = {'Content-Type':'application/json'}
    const body = JSON.stringify(row)
    console.log(body);

    return this._http.post<any>(this.apiUrl + '/insertRecepie', body, this.httpOptions);
  }

  updateNotification(row: InsertExpense): Observable<any> {
    //const headers = {'Content-Type':'application/json'}
    const body = JSON.stringify(row)
    //console.log(body);

    return this._http.post<any>(this.apiUrl + '/updateNotification', body, this.httpOptions);
  }

  selectDataAnalysis(row: InsertExpense): Observable<any> {
    //const headers = {'Content-Type':'application/json'}
    const body = JSON.stringify(row)
    console.log(body);

    return this._http.post<any>(this.apiUrl + '/selectExpenseAnalysis', body, this.httpOptions);
  }

  getNotifications(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getNotifications', '');
  }

  getEvents(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getEvents', '');
  }

  getLastRowsE(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/lastRowsE', '');
  }

  getLastRowsI(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/lastRowsI', '');
  }

  getLastRowsB(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/lastRowsB', '');
  }

  getOptionsP(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsP', '');
  }

  getOptionsS(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsS', '');
  }

  getOptionsA1(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsA1', '');
  }

  getOptionsPi(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsPi', '');
  }

  getOptionsSi(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsSi', '');
  }

  getOptionsMSI(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsMSI', '');
  }

  getOptionsCC(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsCC', '');
  }

  getCCardAnalysis(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getCCA', '');
  }

  getExpAnl(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getExpAnl', '');
  }

  // Get requests for Market Prices
  getLastRowsM(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getLastRowsM', '');
  }

  getOptionsProduct(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsProduct', '');
  }

  getOptionsPlace(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsPlace', '');
  }

  getOptionsUnit(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getOptionsUnit', '');
  }

  getArtists(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getArtists', '');
  }

  getSongs(): Observable<any> {
    return this._http.post<any>(this.apiUrl + '/getSongs', '');
  }


}
