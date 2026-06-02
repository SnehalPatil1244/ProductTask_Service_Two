import { Injectable } from '@angular/core';
import { IEnumProduct, Iproduct, Ires } from '../models/pro';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService{

  productArr : Array<Iproduct> = [
    {
      pName:'Samsung M31',
      Pdetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus:IEnumProduct.Inprogress,
      pId:'123'
    },
     {
      pName:'Iphone 16',
      Pdetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus:IEnumProduct.Dispatch,
      pId:'1235'
    },

     {
      pName:'One plus',
      Pdetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus:IEnumProduct.Delivered,
      pId:'126663'
    },
  ];

  constructor() {
    
   }
  fetchproducts(): Observable<Iproduct[]>{
    return of(this.productArr) 
  }

  statuschange(id : string, status : IEnumProduct) {
    this.productArr.forEach(obj => {
      if(obj.pId === id){
        obj.pStatus = status
      }
    })
  }

  onAddProducts(product : Iproduct) : Observable<Ires<Iproduct>>{
    this.productArr.push(product)
    return of({
      msg : `The New Product Is ${product.pName} Added Successfully !!`,
      data : product
    })
  }
}
