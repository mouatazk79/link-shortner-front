import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowserBarChart } from './browser-bar-chart';

describe('BrowserBarChart', () => {
  let component: BrowserBarChart;
  let fixture: ComponentFixture<BrowserBarChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrowserBarChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrowserBarChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
