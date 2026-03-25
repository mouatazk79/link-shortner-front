import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangeCode } from './exchange-code';

describe('ExchangeCode', () => {
  let component: ExchangeCode;
  let fixture: ComponentFixture<ExchangeCode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangeCode]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangeCode);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
