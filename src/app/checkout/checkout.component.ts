import { Component, OnInit } from '@angular/core';
import { Cart } from '../shared/models/Cart';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';

declare const google: any;

@Component({
  selector: 'app-checkout',
  imports: [CommonModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})


export class CheckoutComponent implements OnInit {
  cart: Cart = new Cart();

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cart = this.cartService.getCart();

    if (!this.cart || this.cart.totalCount <= 0) {
      alert('Your cart is empty.');
      return;
    }

    this.renderGPayButton();
  }

  renderGPayButton() {
    const paymentsClient = new google.payments.api.PaymentsClient({
      environment: 'TEST'
    });

    const paymentRequest = {
      apiVersion: 2,
      apiVersionMinor: 0,
      allowedPaymentMethods: [{
        type: 'CARD',
        parameters: {
          allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
          allowedCardNetworks: ['VISA', 'MASTERCARD']
        },
        tokenizationSpecification: {
          type: 'PAYMENT_GATEWAY',
          parameters: {
            gateway: 'example',
            gatewayMerchantId: 'exampleMerchantId'
          }
        }
      }],
      merchantInfo: {
        merchantName: 'Your Store Name'
      },
      transactionInfo: {
        totalPriceStatus: 'FINAL',
        totalPrice: this.cart.totalPrice.toFixed(2),
        currencyCode: 'INR'
      }
    };

    const button = paymentsClient.createButton({
      onClick: () => {
        paymentsClient.loadPaymentData(paymentRequest).then(() => {
          alert('Payment successful!');
          localStorage.removeItem('cart');
        }).catch((err: any) => {
          console.error('Payment failed', err);
        });
      }
    });

    const gpayDiv = document.getElementById('gpay-button');
    if (gpayDiv && !gpayDiv.hasChildNodes()) {
      gpayDiv.appendChild(button);
    }
  }
}
