import{H as n,l as o}from"./index-cMcOrB36.js";async function c(a,t){const r=n(t);try{if(navigator.share){await navigator.share({text:a,url:r});return}await navigator.clipboard.writeText(a+`
`+r),window.alert(o.t("quizUi.copied"))}catch(i){if(i instanceof DOMException&&i.name==="AbortError")return;window.prompt(o.t("quizUi.copyLink"),r)}}export{c as s};
