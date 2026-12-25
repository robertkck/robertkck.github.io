importScripts('jsQR.js');
onmessage=e=>{const{d,w,h}=e.data,r=jsQR(new Uint8ClampedArray(d),w,h,{inversionAttempts:'dontInvert'});postMessage(r?{t:r.data,l:['topLeftCorner','topRightCorner','bottomRightCorner','bottomLeftCorner'].map(k=>[r.location[k].x/w,r.location[k].y/h])}:null)};
