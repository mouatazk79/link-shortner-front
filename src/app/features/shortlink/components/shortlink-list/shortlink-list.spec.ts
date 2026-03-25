import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShortlinkList } from './shortlink-list';

describe('ShortlinkList', () => {
  let component: ShortlinkList;
  let fixture: ComponentFixture<ShortlinkList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortlinkList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShortlinkList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
