import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditShortlinkForm } from './edit-shortlink-form';

describe('EditShortlinkForm', () => {
  let component: EditShortlinkForm;
  let fixture: ComponentFixture<EditShortlinkForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditShortlinkForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditShortlinkForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
