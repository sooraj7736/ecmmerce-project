import { Component } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  products: any;
  id:number =0;
  constructor(private apiservice: ApiService,private cdr : ChangeDetectorRef,private route : ActivatedRoute) { }
  ngOnInit() {
    this.id=this.route.snapshot.params['id'];
    this.apiservice.getproductsbyid(this.id).subscribe((data : any) => {
      this.products = data;
      this.cdr.detectChanges();
    });
  }
}
