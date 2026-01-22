import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/products-service';
import { Product } from '../../interfaces/product.interface';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-product-list',
  standalone: true,
  templateUrl: './product-list.html'
})
export class ProductListComponent implements OnInit {
  
  private productService = inject(ProductService);

  // Exponemos el signal del servicio para que el HTML lo use
  public productData = this.productService.productResponse;

  // Signal para manejar las cantidades de cada producto
  private quantities = signal<Map<number, number>>(new Map());

  ngOnInit() {
    // Carga inicial: Página 1, 5 elementos
    this.loadProducts(1, 5);
  }

  loadProducts(page: number, size: number) {
    this.productService.getProducts(page, size);
  }

  // Esta función la llamarán los botones de tu paginado chevere
  changePage(newPage: number) {
    const currentPageSize = this.productData()?.pageSize || 5;
    this.loadProducts(newPage, currentPageSize);
  }

  // Obtener la cantidad actual de un producto
  getQuantity(productId: number): number {
    return this.quantities().get(productId) || 1;
  }

  // Aumentar cantidad
  increaseQuantity(productId: number) {
    const currentQuantities = new Map(this.quantities());
    const currentQuantity = currentQuantities.get(productId) || 1;
    currentQuantities.set(productId, currentQuantity + 1);
    this.quantities.set(currentQuantities);
  }

  // Disminuir cantidad
  decreaseQuantity(productId: number) {
    const currentQuantities = new Map(this.quantities());
    const currentQuantity = currentQuantities.get(productId) || 1;
    if (currentQuantity > 1) {
      currentQuantities.set(productId, currentQuantity - 1);
      this.quantities.set(currentQuantities);
    }
  }

  // Enviar a WhatsApp
  addToWhatsApp(product: Product) {
    const quantity = this.getQuantity(product.productId);
    const total = (product.price * quantity).toFixed(2);
    
    const message = `¡Hola! 👋

Quiero ${quantity} unidad${quantity > 1 ? 'es' : ''} de este artículo:

📦 *${product.name}*
💰 Precio unitario: $${product.price}
🔢 Cantidad: ${quantity}
💵 Total: $${total}
🏷️ SKU: ${product.sku}

¿Está disponible?`;

    const whatsappUrl = `https://wa.me/${environment.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  }
}