import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface CustomerModel {
  id: string;
  name: string;
  address: string;
  salary: number;
}

@Component({
  selector: 'app-customer',
  imports: [FormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {
  customerArray: CustomerModel[] = [];
  
  customer: CustomerModel = {
    id: "",
    name: "",
    address: "",
    salary: 0
  }

  constructor(private http:HttpClient, private cdr:ChangeDetectorRef){
  }
  
  ngOnInit(): void {
    this.getAll();
  }

  getAll(){
    this.http.get<CustomerModel[]>("http://localhost:8080/customer/get-all").subscribe(data => {
      console.log(data);
      this.customerArray = data;
      this.cdr.detectChanges();
    });
  }

  addCustomer(){
    this.http.post("http://localhost:8080/customer/add", this.customer).subscribe(data => {
      if (data === true) {
        alert("Customer added successfully");
        this.getAll();
      }
    });
  }
}
