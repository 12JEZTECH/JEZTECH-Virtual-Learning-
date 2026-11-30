/** Only normalise supplied evidence; never infer a payment or verification. */
export function receiptInput(phoneValue:string,receiptValue:string){
 const phone=phoneValue.trim().replace(/[\s+()-]/g,'');
 if(!/^(?:254[17]\d{8}|0[17]\d{8})$/.test(phone))throw new Error('Enter the phone used to pay, for example 0712345678 or +254712345678.');
 const text=receiptValue.trim().toUpperCase();
 // Accept a code or the usual SMS prefix, without silently truncating pasted text.
 const receipt=/^([A-Z0-9]{10})\s+CONFIRMED\b/.exec(text)?.[1]||text;
 if(!/^[A-Z0-9]{10}$/.test(receipt))throw new Error('Enter the 10-character M-Pesa transaction code, or paste the confirmation SMS. Do not enter your PIN.');
 return {phone,receipt};
}
