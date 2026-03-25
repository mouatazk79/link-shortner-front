import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExchangeCodeService } from '../../service/exchange-code-service';

@Component({
  selector: 'app-exchange-code',
  imports: [],
  templateUrl: './exchange-code.html',
  styleUrl: './exchange-code.css',
})
export class ExchangeCode implements OnInit{
  activatedRoute=inject(ActivatedRoute);
  exchangeCode=inject(ExchangeCodeService);
  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe(params => {
      const code = params.get('code');
      console.log(code)
      if (!code) {
        console.error('Authorization code missing');
        return;
      }
     console.log(this.exchangeCode.exchangeCode(code));
    });
  }

}
