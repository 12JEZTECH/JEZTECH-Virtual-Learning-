'use client';
import {useEffect,useRef,useState} from 'react';
import {requestJson} from '../network/request';
import {receiptInput} from './receipt-input';
type Saved={id:string;status?:string;alreadyRecorded?:boolean};
export default function ReceiptForm({purpose,phone='',lessonId,onSaved,statuses=[]}:{purpose:'tuition'|'registration'|'lesson';phone?:string;lessonId?:string;onSaved?:()=>void;statuses?:{id:string;status:string}[]}){
 const [payer,setPayer]=useState(phone),[receipt,setReceipt]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[saved,setSaved]=useState<(Saved&{receipt:string})|null>(null);
 useEffect(()=>{if(!saved)return;const latest=statuses.find(s=>s.id===saved.id);if(latest&&latest.status!==saved.status)setSaved(previous=>previous?{...previous,status:latest.status}:previous)},[statuses,saved?.id,saved?.status]);
 const working=useRef(false),feedback=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!saved&&!error)return;feedback.current?.focus({preventScroll:true});feedback.current?.scrollIntoView({block:'nearest'})},[saved,error]);
 async function submit(e:React.FormEvent){e.preventDefault();if(working.current)return;setError('');setSaved(null);let evidence;try{evidence=receiptInput(payer,receipt)}catch(e){setError((e as Error).message);return}
  working.current=true;setBusy(true);
  try{const endpoint=purpose==='tuition'?'/api/access':purpose==='registration'?'/api/registration-fees':'/api/workspace';const action=purpose==='tuition'?'claimSubscription':purpose==='registration'?'claimRegistrationFee':'claimPayment';
   const result=await requestJson<Saved>(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...evidence,...(lessonId?{lessonId}:{})})});
   if(!result.id)throw new Error('The server did not return a receipt record. Check your saved payment status before submitting again.');
   setSaved({...result,receipt:evidence.receipt});setReceipt('');
   // A slow optional refresh must not hide a successful, persisted submission.
   try{onSaved?.()}catch{/* The saved record is already confirmed by the server. */}
  }catch(e){setError((e as Error).message)}finally{working.current=false;setBusy(false)}
 }
 return <form noValidate onSubmit={submit} aria-label={'Submit '+purpose+' receipt'}>
  <label>M-Pesa phone<input name="phone" type="tel" autoComplete="tel" value={payer} onChange={e=>setPayer(e.target.value)} placeholder="0712345678" disabled={busy} required/></label>
  <label>Transaction receipt<input name="receipt" type="text" autoCapitalize="characters" autoComplete="off" spellCheck={false} value={receipt} onChange={e=>setReceipt(e.target.value)} placeholder="10-character code or confirmation SMS" disabled={busy} required aria-describedby="receipt-help"/></label>
  <p id="receipt-help" className="small">Use the transaction code from the M-Pesa SMS. Your PIN is never needed.</p>
  <button type="submit" disabled={busy}>{busy?'Saving receipt…':'Submit '+(purpose==='tuition'?'tuition ':purpose==='registration'?'registration ':'')+'receipt'}</button>
  {(saved||error)&&<div ref={feedback} tabIndex={-1} className="notice receipt-feedback" role={error?'alert':'status'} aria-live="polite">{error?<><b>Receipt not submitted</b><p>{error}</p><p>Your entries are kept above. Correct them and submit again.</p></>:saved&&<><b>{saved.alreadyRecorded?'Receipt already saved':'Receipt submitted successfully'}</b><p>Transaction: <strong>{saved.receipt}</strong><br/>Record: {saved.id}<br/>Status: <strong>{saved.status||'pending'}</strong></p><p>{saved.status==='verified'?'Your payment was verified. Check your learning access above.':saved.status==='rejected'?'This receipt was rejected. Contact the administrator for review.':'Awaiting administrator verification. You do not need to submit this receipt or pay again.'}</p></>}</div>}
 </form>
}
