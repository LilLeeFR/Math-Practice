export function normalizeAnswer(v){return String(v??"").trim().toLowerCase().replace(/[−–]/g,"-").replace(/\s+/g,"").replace(/\$/g,"").replace(/,/g,"")}
export function numericValue(v){const s=normalizeAnswer(v);if(/^[-+]?\d*\.?\d+$/.test(s))return Number(s);const m=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);if(m)return Number(m[2])===0?NaN:Number(m[1])/Number(m[2]);return NaN}
export function equivalentAnswer(a,b){if(normalizeAnswer(a)===normalizeAnswer(b))return true;const x=numericValue(a),y=numericValue(b);return Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<1e-9}
export function checkAnswer(input,expected){return String(expected).split(" or ").some(x=>equivalentAnswer(input,x))}
