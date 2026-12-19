import React from 'react';
export default function Field({label,name,options,textarea=false,wide=false,required=false,...props}){
 const id='field-'+name;
 return <div className={'field'+(wide?' field-wide':'')}><label htmlFor={id}>{label}{required?' *':''}</label>{options?<select id={id} name={name} required={required} {...props}><option value="">Choose an option</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</select>:textarea?<textarea id={id} name={name} required={required} rows={4} {...props}/>:<input id={id} name={name} required={required} {...props}/>}</div>
}
