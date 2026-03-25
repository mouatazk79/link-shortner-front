import { Observable } from "rxjs";
import { ShortLink } from "./short-link.model";

export abstract class ShortLinkRepository {
abstract addShortLink(shortLink:ShortLink):Observable<void>;
abstract editShortLink(shortLink:ShortLink):Observable<ShortLink>;
abstract deleteShortLink(shortLinkId:string):Observable<void>;
abstract shortLinks():Observable<ShortLink[]>;
}