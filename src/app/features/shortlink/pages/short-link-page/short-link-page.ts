import { Component, inject, OnInit, signal } from '@angular/core';
import { AddShortlinkForm } from "../../components/add-shortlink-form/add-shortlink-form";
import { ShortlinkList } from "../../components/shortlink-list/shortlink-list";
import { EditShortlinkForm } from "../../components/edit-shortlink-form/edit-shortlink-form";
import { ShortLinkFacade } from '../../application/short-link-facade';
import { ShortLink } from '../../domain/short-link.model';
import { Sidebar } from "../../../../shared/ui/sidebar/sidebar";
import { Header } from "../../../../shared/ui/header/header";

@Component({
  selector: 'app-short-link-page',
  imports: [AddShortlinkForm, ShortlinkList, EditShortlinkForm, Sidebar, Header],
  templateUrl: './short-link-page.html',
  styleUrl: './short-link-page.css',
})
export class ShortLinkPage implements OnInit{
  private shortLinkFacade=inject(ShortLinkFacade);
  shortLinksList=signal<ShortLink[]>([])
  shortLinksAddFormActive=signal<boolean>(false)
  shortLinksEditFormActive=signal<boolean>(false)
  ngOnInit(): void {
      this.shortLinkFacade.loadShortLinks()
      this.shortLinksList.set(this.shortLinkFacade.shortLinks())
  }
  openAddListForm(){
    this.shortLinksAddFormActive.set(true);  
  }
}
