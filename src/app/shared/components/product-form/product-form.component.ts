import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/pro';
import { ProductService } from '../../services/product.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
@ViewChild('ProductForm') ProductForm !: NgForm
  constructor( private productservice : ProductService,
              private snackbar : SnackbarService
   ) { }

  ngOnInit(): void {
  }
  onproductsubmit(){
    if(this.ProductForm.valid){
      let product : Iproduct = {
        ...this.ProductForm.value,id : Date.now().toString()
      }
      this.ProductForm.reset()
      this.productservice.onAddProducts(product)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
    
  }

}
