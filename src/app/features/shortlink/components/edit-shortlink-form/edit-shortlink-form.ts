import { Component, inject, OnInit, signal } from '@angular/core';
import { ShortLinkFacade } from '../../application/short-link-facade';
import { ShortLink } from '../../domain/short-link.model';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-edit-shortlink-form',
  imports: [FormField],
  templateUrl: './edit-shortlink-form.html',
  styleUrl: './edit-shortlink-form.css',
})
export class EditShortlinkForm implements OnInit {
    private shortLinkFacade=inject(ShortLinkFacade);
   selectedShortLink=signal<ShortLink|null>(null)
   editShortLinkModel=signal<ShortLink>({
     longLink: '',
   })
  editShortLinkForm=form(this.editShortLinkModel,(schemaPath) => {
    required(schemaPath.longLink, {message: 'Long URL is required'});
  })
  ngOnInit(): void {
      const selected = this.shortLinkFacade.selectedShortLink();
      this.selectedShortLink.set(selected);
      if (selected) {
        this.editShortLinkModel.set({
          id: selected.id,
          shortLink: selected.shortLink,
          longLink: selected.longLink,
        });
      }
  }
  editShortLink(){
    if (this.editShortLinkForm().invalid()) {
      this.editShortLinkForm.longLink().markAsTouched();
      return;
    }

    const selected = this.selectedShortLink();
    if (selected) {
      this.shortLinkFacade.editShortLink({
        ...selected,
        ...this.editShortLinkForm().value(),
      });
    }
  }
  cancel(){
    this.selectedShortLink.set(null)
    this.editShortLinkModel.set({longLink: ''})
  }

}
