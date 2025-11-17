import{c as d,r as t}from"./index-CLH5n4xN.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],m=d("star",p);function h(){const[r,s]=t.useState([]),[c,a]=t.useState(!0),[n,e]=t.useState(null);return t.useEffect(()=>{const u="https://dummyjson.com/products";async function l(){try{a(!0);const i=await(await fetch(u)).json();s(i.products||[]),e(null)}catch(o){e(o.message),s([])}finally{a(!1)}}l()},[]),{products:r,loading:c,error:n}}export{m as S,h as U};
