import { Component } from '@angular/core';
import { ProductListComponent } from '../../components/product-list/product-list';

@Component({
  selector: 'app-home-page',
  imports: [ProductListComponent],
  templateUrl: './home-page.html',
  standalone: true,
})
export class HomePage {

}
