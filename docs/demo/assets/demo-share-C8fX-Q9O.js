import"./buildUrl-BH7bYFIL.js";import{x as i}from"./index-CQI_zMT-.js";async function s(a,t){const r=i(t);try{if(navigator.share){await navigator.share({text:a,url:r});return}await navigator.clipboard.writeText(a+`
`+r),window.alert("Ссылка скопирована")}catch(o){if(o instanceof DOMException&&o.name==="AbortError")return;window.prompt("Скопируйте ссылку",r)}}export{s};
