export class RequestError extends Error{constructor(message:string,public status=0){super(message);this.name='RequestError'}}
/** Bounds both response headers and body; mutations are never retried automatically. */
export async function requestJson<T>(url:string,init:RequestInit={},options:{timeoutMs?:number;fetcher?:typeof fetch}={}):Promise<T>{
 const controller=new AbortController(),write=!!init.method&&!['GET','HEAD'].includes(init.method.toUpperCase()),original=init.signal;
 let timedOut=false;let timer:ReturnType<typeof setTimeout>|undefined;
 const cancelled=()=>controller.abort(original?.reason);if(original?.aborted)cancelled();else original?.addEventListener('abort',cancelled,{once:true});
 const work=(async()=>{const response=await (options.fetcher||fetch)(url,{...init,cache:init.cache||'no-store',signal:controller.signal});
 if(response.status===401)throw new RequestError('Your session has ended. Sign in again, then retry.',401);
 if(!response.headers.get('content-type')?.toLowerCase().includes('application/json'))throw new RequestError('The server returned an unexpected page. Sign in again or reload this page.',response.status);
 let result:T&{error?:string};try{result=await response.json() as T&{error?:string}}catch{throw new RequestError('The server response could not be read. Reload to check the latest records.',response.status)}
 if(!response.ok)throw new RequestError(result?.error||'The request could not be completed.',response.status);return result;})();
 const timeout=new Promise<never>((_,reject)=>{timer=setTimeout(()=>{timedOut=true;controller.abort();reject(new RequestError(write?'The request timed out. It may already have been saved. Refresh the records before submitting again.':'Loading took too long. Check your connection, then select Retry.'));},options.timeoutMs??15000)});
 try{return await Promise.race([work,timeout])}catch(e){if(timedOut)throw new RequestError(write?'The request timed out. It may already have been saved. Refresh the records before submitting again.':'Loading took too long. Check your connection, then select Retry.');if(e instanceof RequestError)throw e;if(original?.aborted)throw new RequestError('The request was cancelled.');throw new RequestError(write?'The connection was interrupted. Refresh the records before submitting again.':'Unable to connect. Check your connection, then retry.')}finally{if(timer)clearTimeout(timer);original?.removeEventListener('abort',cancelled)}
}
