import{c,r as a,b as n,d as i,j as e}from"./index-CLH5n4xN.js";import{P as l}from"./ProductItem-Di9loZ87.js";import"./UseFetchProduct-VTVZF68e.js";import"./LazyImage-Yf57_jG9.js";import"./plus-BqGLOpCQ.js";import"./shopping-cart-mb3YAc-i.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],d=c("search",u);function p(){const[t,o]=a.useState(""),s=n();return a.useEffect(()=>{const r=setTimeout(()=>{s(i(t.trim()))},500);return()=>clearTimeout(r)},[t,s]),e.jsx("div",{className:"flex items-center justify-center mt-8 mb-2",children:e.jsxs("div",{className:"relative w-full max-w-3xl m-4",children:[e.jsx("input",{type:"text",placeholder:"Search by Product Title or Category...",className:`
            w-full h-12 pl-12 pr-4 rounded-xl
            transition-all duration-300 border-2
            font-semibold
            border-[#BFA6A0] text-[#BFA6A0]
            shadow-[0_4px_12px_rgba(0,0,0,0.1)]
            focus:shadow-[0_6px_20px_rgba(0,0,0,0.15)]
            hover:shadow-[0_5px_15px_rgba(0,0,0,0.12)]
          `,value:t,onChange:r=>o(r.target.value)}),e.jsx(d,{className:"absolute left-4 top-1/2 -translate-y-1/2 text-[#BFA6A0] w-5 h-5"})]})})}function b(){return e.jsx("div",{children:e.jsxs("section",{className:"relative z-20 py-2",children:[e.jsx(p,{}),e.jsx(l,{})]})})}export{b as default};
