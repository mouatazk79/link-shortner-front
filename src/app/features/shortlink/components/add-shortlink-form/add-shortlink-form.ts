import { Component, inject, signal } from '@angular/core';
import { ShortLinkFacade } from '../../application/short-link-facade';
import {form, FormField, required} from '@angular/forms/signals';
import { ShortLink } from '../../domain/short-link.model';

@Component({
  selector: 'app-add-shortlink-form',
  imports: [FormField],
  templateUrl: './add-shortlink-form.html',
  styleUrl: './add-shortlink-form.css',
})
export class AddShortlinkForm {
  shortLinkFacade=inject(ShortLinkFacade)
  addShortLinkModel=signal<ShortLink>({
    longLink: ''
  })
  addShortLinkForm=form(this.addShortLinkModel,(schemaPath) => {
        required(schemaPath.longLink, {message: 'Email is required'});
  })
  addShortLink() {
    if (this.addShortLinkForm().invalid()) {
      this.addShortLinkForm.longLink().markAsTouched();
      return;
    }
    this.shortLinkFacade.addShortLink(this.addShortLinkForm().value());
  }



}
