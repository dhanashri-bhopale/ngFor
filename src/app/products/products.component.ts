import { Component, OnInit } from '@angular/core';
import { productsData } from '../shared/consts/product';
import { Iproduct } from '../shared/models/product';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {

  productsArr: Array<Iproduct> = productsData;

}
