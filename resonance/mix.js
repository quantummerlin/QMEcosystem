/* Original Python-derived Genesis recipe balance, preserved as relative weights. */
(function(root){
function signature(fs){if(!Array.isArray(fs)||!fs.length||fs.length>9||fs.some(f=>!Number.isFinite(f)||f<=0))throw Error("Invalid frequencies.");const low=Math.min(...fs);return fs.map(f=>f===low||f<=100?1:(f<=400?.2:f<=1000?.1:.05)/fs.length)}
function expanded(fs){return fs.map((_,i)=>[.7,.5,.3,.2,.15,.1,.08,.05,.03][i])}
function equal(fs){return fs.map(()=>1)}
root.ResonanceMix={signature,expanded,equal};
})(typeof globalThis!=="undefined"?globalThis:this);