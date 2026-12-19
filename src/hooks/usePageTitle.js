import {useEffect} from 'react';
export default function usePageTitle(title){useEffect(()=>{document.title=title==='Home'?'Tuzla Transport LLC | Reliable Freight Solutions':title+' | Tuzla Transport LLC'},[title]);}
