import { Component, Input, OnInit } from '@angular/core';
import { IEnumProduct, Iproduct } from '../../models/pro';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
  productArr !: Iproduct[]
  ProductEnum = IEnumProduct

  constructor(private productservice : ProductService) { }

  ngOnInit(): void {
    this.productservice.fetchproducts()
    .subscribe({
      next : data => {
        this.productArr = data
        console.log(data);
      }
    })
  }
  onpstatuschange(pId : string , ProductStatus : IEnumProduct){
    this.productservice.statuschange(pId,ProductStatus)

  }

  trackbyfun(index : number , prd : Iproduct){
    return prd.pId
  }
}
