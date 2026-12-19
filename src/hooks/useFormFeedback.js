import { useState } from 'react';
export const THANKS = 'Thanks! Our team will reach out to you soon.';
export function useFormFeedback(message=THANKS){
 const [feedback,setFeedback]=useState(null);
 const submit=event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return false;
 for(const element of form.elements){if(element.required&&['text','tel','email','textarea'].includes(element.type)&&!element.value.trim()){element.focus();setFeedback({message:'Please complete all required fields.',error:true});return false;}}
 form.reset();setFeedback({message,error:false});return true;};
 return {feedback,submit,setFeedback};
}
