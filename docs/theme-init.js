/* Geometry Lab is light-only (Brilliant style): pin the light theme. */
(()=>{const root=document.documentElement;root.dataset.theme='light';root.style.colorScheme='light';const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content='#ffffff';try{localStorage.setItem('geometry-lab-theme','light');}catch{}})();
