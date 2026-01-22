import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterAuth } from '../../components/footer/footer-auth';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, FooterAuth],
  templateUrl: './auth-layout.html',
})
export class AuthLayout {

}
