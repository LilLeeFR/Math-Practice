export function normalizeAnswer(v){return String(v??"").trim().toLowerCase().replace(/[−–]/g,"-").replace(/\s+/g,"").replace(/\$/g,"").replace(/,/g,"").replace(/∞/g,"infinity")}
export function numericValue(v){const s=normalizeAnswer(v);if(/^[-+]?\d*\.?\d+$/.test(s))return Number(s);const m=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);if(m)return Number(m[2])===0?NaN:Number(m[1])/Number(m[2]);return NaN}
export function equivalentAnswer(a,b){if(normalizeAnswer(a)===normalizeAnswer(b))return true;const x=numericValue(a),y=numericValue(b);return Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=1e-9*Math.max(1,Math.abs(y))}
function splitAlternatives(s){return String(s).split(/\s+or\s+/i).map(x=>x.trim()).filter(Boolean)}
function normalizeExpression(s){return normalizeAnswer(s).replace(/[()]/g,"")}
export function checkAnswer(input,expected){const a=String(input??"").trim(),targets=splitAlternatives(expected);if(targets.some(x=>equivalentAnswer(a,x)))return true;const na=normalizeExpression(a);return targets.some(x=>normalizeExpression(x)===na)}
export function formatNumber(n){if(!Number.isFinite(n))return String(n);return String(Number(n.toFixed(6)))}
export function seededNumber(seed,min,max){let x=Math.sin(seed*9301+49297)*233280;x=x-Math.floor(x);return min+Math.floor(x*(max-min+1))}
export function makeQuestion(skill,variant=0){
 const id=skill.id,k=variant+1;
 const n=(a,b)=>seededNumber(id*31+k*17,a,b);
 const q=(prompt,answer,explain)=>({prompt,answer:String(answer),explain,variant});
 switch(id){
 case 1:{const d=n(2,12),a=n(20,70),delta=n(2,15);return q(`${a} - x/${d} = ${a+delta}`,formatNumber(-d*delta),"Subtract the constant, then multiply by the denominator.");}
 case 2:{const x=n(-8,8),a=n(3,9),b=n(1,5),c=n(-10,10),rhs=(a-b)*x+c;return q(`${a}x + ${c} = ${b}x + ${(b*x+c)}`,formatNumber(x),"Collect x-terms on one side and constants on the other.");}
 case 3:{const x=n(-5,8),a=n(2,5),b=n(1,4),c=n(-8,8),d=n(1,5),rhs=(a-b)*x+c+d;return q(`${a}(x + ${c}) - ${b}x + ${d} = ${rhs+a*c}`,formatNumber(x),"Distribute first, combine like terms, then isolate x.");}
 case 4:{const den=n(2,8),x=n(-5,8),num=n(1,5),offset=n(1,6),rhs=num/den*(x+offset);return q(`(${num}/${den})(x + ${offset}) = ${formatNumber(rhs)}`,formatNumber(x),"Undo the outside fraction, then subtract the inside constant.");}
 case 5:{const x=n(-8,8),a=n(2,8),b=n(1,5),kind=variant%3;if(kind===0)return q(`${a}(x + ${b}) = ${a}x + ${a*b}`,"infinitely many","Both sides simplify to the same expression.");if(kind===1)return q(`${a}x + ${b} = ${a}x + ${b+1}`,"no solution","The variable terms cancel and leave a false statement.");return q(`${a}x + ${b} = ${a}(x - 1) + ${b+ a}`,"infinitely many","Both sides are equivalent.");}
 case 6:{const d=n(2,9),v=n(2,15);return q(`${v*d} = |x/${d}|`,`${v*d*d} or -${v*d*d}`,"Set the expression inside absolute value equal to both positive and negative values.");}
 case 8:{const x=n(2,15),a=n(2,12),b=n(2,12);return q(`${a}/x = ${a/x*b}/${b}`,formatNumber(x),"Cross multiply and isolate the variable.");}
 case 12:{const x=n(-8,8),a=-n(2,9),b=a*x;return q(`${a}x ≤ ${b}`,x>=0? "x ≥ "+x:"x ≥ "+x,"Divide by the negative coefficient and reverse the inequality sign.");}
 case 18:{const x1=n(-5,5),y1=n(-8,8),m=n(-5,5)||2,dx=n(1,5);return q(`Find the slope through (${x1}, ${y1}) and (${x1+dx}, ${y1+m*dx}).`,formatNumber(m),"Use change in y divided by change in x.");}
 case 22:{const m=n(-8,8),b=n(-9,9);return q(`Identify the y-intercept: y = ${m}x + ${b}.`,b,"The y-intercept is the constant b in y = mx + b.");}
 case 26:{const x=n(-8,8),y=n(-8,8),m=n(-5,5)||2;return q(`Write y=mx+b through (${x},${y}) with slope ${m}.`,`y = ${m}x + ${y-m*x}`,"Substitute the point and slope into point-slope form.");}
 case 27:{const x=n(-5,5),y=n(-5,5),m=n(-4,4)||2,dx=n(1,4);return q(`Write the equation through (${x},${y}) and (${x+dx},${y+m*dx}).`,`y = ${m}x + ${y-m*x}`,"Find slope, then substitute one point to find b.");}
 case 29:{const x=n(-8,8),m=n(1,8);return q(`Find the x-intercept of y = ${m}x - ${m*x}.`,x,"Set y equal to zero and solve.");}
 case 30:{const m=n(-5,5)||2,b=n(-5,5);return q(`Are (0,${b}), (1,${b+m}), (2,${b+2*m}) linear?`,"yes","The rate of change is constant.");}
 case 39:{const m=n(1,7),run=n(1,5);return q(`A line falls ${m*run} units while moving ${run} units right. Find its slope.`,-m,"A downward line has negative rise over positive run.");}
 case 41:{const m=n(1,7),b=n(-9,9);return q(`Find the y-intercept of y = ${b} + ${m}/3x.`,b,"The constant term is the y-intercept.");}
 case 48:{const rate=n(-7,7)||-3,start=n(10,50),t=n(2,8);return q(`A quantity changes from ${start} to ${start+rate*t} over ${t} minutes. Find the rate per minute.`,formatNumber(rate),"Subtract the starting value from the ending value, then divide by elapsed time.");}
 case 50:{const m=-n(1,7),b=n(5,30);return q(`Table: x = 0, 1, 2; y = ${b}, ${b+m}, ${b+2*m}. Write y=mx+b.`,`y = ${m}x + ${b}`,"The y-value changes by the slope each time x increases by one.");}
 case 54:{const a=n(2,12),b=n(2,12),e=n(2,4),f=n(1,3);const gcd=(x,y)=>y?gcd(y,x%y):x;return q(`Find the GCF of ${a*e}x^${e}y^${f+1} and ${b*e}x^${e+1}y^${f}.`,`${gcd(a*e,b*e)}x^${e}y^${f}`,"Take the greatest common factor of coefficients and lowest shared exponents.");}
 case 55:{const unit=n(2,9),qty=n(2,8);return q(`${unit*qty} dollars for ${qty} items. Find the unit rate.`,unit+" dollars per item","Divide total cost by number of items.");}
 default:return q(skill.example,skill.answer,skill.review);
 }
}
