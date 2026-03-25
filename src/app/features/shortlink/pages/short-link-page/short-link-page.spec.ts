import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShortLinkPage } from './short-link-page';

describe('ShortLinkPage', () => {
  let component: ShortLinkPage;
  let fixture: ComponentFixture<ShortLinkPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortLinkPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShortLinkPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
