// Mukofotli reklama (Monetag, Rewarded Interstitial).
(function(){
  const ZONE='12583017';
  const FN='show_'+ZONE;
  let loading=null;
  function load(){
    if(window[FN])return Promise.resolve();
    return loading||(loading=new Promise((ok,fail)=>{
      const s=document.createElement('script');
      s.src='https://libtl.com/sdk.js';
      s.dataset.zone=ZONE;
      s.dataset.sdk=FN;
      s.onload=ok;
      s.onerror=()=>{loading=null;s.remove();fail()};
      document.head.appendChild(s);
    }));
  }
  window.Ads={
    on:true,
    // reklama oxirigacha ko'rilsa true, chiqmasa false
    async watch(){
      try{await load();await window[FN]();return true}
      catch(e){return false}
    }
  };
  load().catch(()=>{});
})();
