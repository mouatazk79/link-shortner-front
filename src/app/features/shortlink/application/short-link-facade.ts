import { inject, Injectable, signal } from '@angular/core';
import { ShortLinkRepository } from '../domain/short-link.repository';
import { ShortLink } from "../domain/short-link.model";

@Injectable({
  providedIn: 'root',
})
export class ShortLinkFacade {
  private shortLinkRepository=inject(ShortLinkRepository);
  private readonly _shortLinks=signal<ShortLink[]>([])
  private readonly _shortLink=signal<ShortLink|null>(null)
  readonly shortLinks=this._shortLinks.asReadonly()
  readonly shortLink=this._shortLink.asReadonly()
  readonly selectedShortLink=this._shortLink.asReadonly()
  loadShortLinks(){
    this.shortLinkRepository.shortLinks().subscribe({
      next: data=> this._shortLinks.set(data)
    }
    )
  }
  addShortLink(shortLink:ShortLink){
    this.shortLinkRepository.addShortLink(shortLink)
  }
  editShortLink(shortLink:ShortLink){
    this.shortLinkRepository.editShortLink(shortLink).subscribe(
{
  next: data=> {
    this._shortLink.set(data);
  }
}
)
}

selectShortLink(shortLink:ShortLink|null){
  this._shortLink.set(shortLink);
}

deleteShortLink(shortLinkId:string){
  this.shortLinkRepository.deleteShortLink(shortLinkId);
}


  
}
