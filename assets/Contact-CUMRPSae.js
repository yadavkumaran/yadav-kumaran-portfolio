import{c as t,r as p,j as e,p as s,M as x}from"./index-Cu8jJZ6A.js";import{M as u}from"./map-pin-nmZjppkV.js";import{G as j}from"./github-C0TBbhcg.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=t("Instagram",[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=t("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=t("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=t("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r=t("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]),v={GitHub:j,LinkedIn:g,Instagram:y,LeetCode:r};function z(){const[i,o]=p.useState(!1),l=a=>{a.preventDefault();const n=new FormData(a.currentTarget),c=n.get("name"),d=n.get("message"),h=encodeURIComponent(`Portfolio inquiry from ${c||"visitor"}`),m=encodeURIComponent(d||"Hi Yadav, I would like to connect.");window.location.href=`mailto:${s.email}?subject=${h}&body=${m}`,o(!0)};return e.jsxs("section",{className:"section-shell contact",id:"contact",children:[e.jsxs("div",{className:"section-heading","data-reveal":!0,children:[e.jsx("span",{children:"Contact"}),e.jsx("h2",{children:"Have an idea, internship opportunity, or project? Let us build it."})]}),e.jsxs("div",{className:"contact-grid",children:[e.jsxs("div",{className:"contact-card glass-panel","data-reveal":!0,children:[e.jsx("img",{src:"./assets/yadav-headshot.png",alt:"Yadav Kumaran headshot",loading:"lazy"}),e.jsxs("div",{className:"contact-lines",children:[e.jsxs("a",{href:`mailto:${s.email}`,children:[e.jsx(x,{size:18}),s.email]}),e.jsxs("a",{href:`tel:${s.phone.replace(/\s/g,"")}`,children:[e.jsx(b,{size:18}),s.phone]}),e.jsxs("span",{children:[e.jsx(u,{size:18}),s.location]})]}),e.jsxs("a",{className:"whatsapp magnetic",href:`https://wa.me/${s.whatsapp}`,target:"_blank",rel:"noreferrer",children:[e.jsx(f,{size:18}),"WhatsApp Me"]})]}),e.jsxs("form",{className:"contact-form glass-panel",onSubmit:l,"data-reveal":!0,children:[e.jsxs("label",{children:["Name",e.jsx("input",{name:"name",type:"text",placeholder:"Your name",required:!0})]}),e.jsxs("label",{children:["Email",e.jsx("input",{name:"email",type:"email",placeholder:"your@email.com",required:!0})]}),e.jsxs("label",{children:["Message",e.jsx("textarea",{name:"message",rows:"5",placeholder:"Tell me about your project or opportunity",required:!0})]}),e.jsxs("button",{className:"button primary magnetic",type:"submit",children:["Send Message",e.jsx(r,{size:18})]}),i&&e.jsx("p",{className:"form-note",children:"Opening your email app with the message ready."})]})]}),e.jsx("div",{className:"social-row","data-reveal":!0,children:s.socials.map(a=>{const n=v[a.label]||r;return e.jsxs("a",{href:a.href,"aria-label":a.label,children:[e.jsx(n,{size:18}),a.label]},a.label)})})]})}export{z as default};
