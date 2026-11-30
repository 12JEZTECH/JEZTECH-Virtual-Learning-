import {requestJson,RequestError} from './request';
/** One current read; an expired identity pauses polling until an explicit retry. */
export class SessionReader {
 private controller:AbortController|null=null;
 private url='';
 private sequence=0;
 private paused=false;
 constructor(private fetcher:typeof fetch=fetch){}
 async read<T>(url:string):Promise<T|undefined>{
  if(this.paused||this.controller&&this.url===url)return;
  this.cancel();const sequence=this.sequence,controller=new AbortController();this.controller=controller;this.url=url;
  try{const result=await requestJson<T>(url,{signal:controller.signal},{fetcher:this.fetcher});if(sequence===this.sequence)return result}
  catch(e){if(sequence!==this.sequence)return;if(e instanceof RequestError&&e.status===401)this.paused=true;throw e}
  finally{if(sequence===this.sequence){this.controller=null;this.url=''}}
 }
 resume(){this.paused=false}
 cancel(){this.sequence++;this.controller?.abort();this.controller=null;this.url=''}
}
