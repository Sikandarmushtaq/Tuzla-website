import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
export default function FormFeedback({message,error=false}){if(!message)return null;return <div className={'form-feedback'+(error?' form-error':'')} role={error?'alert':'status'}>{error?<AlertCircle size={20}/>:<CheckCircle2 size={20}/>}<span>{message}</span></div>}
