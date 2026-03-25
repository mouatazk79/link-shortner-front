import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddShortlinkForm } from './add-shortlink-form';

describe('AddShortlinkForm', () => {
  let component: AddShortlinkForm;
  let fixture: ComponentFixture<AddShortlinkForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddShortlinkForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddShortlinkForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
