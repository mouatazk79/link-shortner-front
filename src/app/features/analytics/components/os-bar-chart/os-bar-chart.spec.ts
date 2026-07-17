import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OsBarChart } from './os-bar-chart';

describe('OsBarChart', () => {
  let component: OsBarChart;
  let fixture: ComponentFixture<OsBarChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OsBarChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OsBarChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
