import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticPage } from './analytic-page';

describe('AnalyticPage', () => {
  let component: AnalyticPage;
  let fixture: ComponentFixture<AnalyticPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyticPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
