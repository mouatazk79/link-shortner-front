import { Component, inject, input, output } from '@angular/core';
import { ShortLink } from '../../domain/short-link.model';
import { ShortLinkFacade } from '../../application/short-link-facade';

@Component({
  selector: 'app-shortlink-list',
  imports: [],
  standalone:true,
  templateUrl: './shortlink-list.html',
  styleUrl: './shortlink-list.css',
})
export class ShortlinkList {
  private shortLinkFacade=inject(ShortLinkFacade);
  shortLinks=input<ShortLink[]>([]);
  openAddShortLinkForm=output<void>();
  selectShortLink(shortLink:ShortLink){
    this.shortLinkFacade.selectShortLink(shortLink);
  }
  triggerOpenAddShortLinkForm(){
    this.openAddShortLinkForm.emit();
  }
  deleteShortLink(shortLinkId:string){
    this.shortLinkFacade.deleteShortLink(shortLinkId)
  }

}
