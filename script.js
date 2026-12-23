const display=document.getElementById("display");
const expression=document.getElementById("expression");
const keys=document.getElementById("keys");
let current="0",previous=null,operator=null,waiting=false,justCalculated=false;
const symbols={"+":"+","−":"−","×":"×","÷":"÷"};
function format(value){if(!Number.isFinite(value))return "Error";const rounded=Number.parseFloat(value.toPrecision(12));return String(rounded)}
function render(){display.textContent=current;expression.textContent=previous!==null&&operator?previous+" "+operator+(waiting?"":" "+current):""}
function inputDigit(digit){if(current==="Error"){clearAll()}if(waiting||justCalculated){current=digit==="."?"0.":digit;waiting=false;justCalculated=false}else if(digit==="."){if(!current.includes("."))current+="."}else{current=current==="0"?digit:current.length<14?current+digit:current}render()}
function chooseOperator(next){if(current==="Error")return;if(operator&&!waiting)calculate(false);previous=current;operator=next;waiting=true;justCalculated=false;render()}
function calculate(final=true){if(previous===null||!operator)return;const a=Number(previous),b=Number(current);let result;switch(operator){case"+":result=a+b;break;case"−":result=a-b;break;case"×":result=a*b;break;case"÷":result=b===0?NaN:a/b;break;default:return}const shown=Number.isFinite(result)?format(result):"Error";expression.textContent=previous+" "+operator+" "+current+" =";current=shown;previous=null;operator=null;waiting=false;justCalculated=final;render()}
function clearAll(){current="0";previous=null;operator=null;waiting=false;justCalculated=false;render()}
function deleteLast(){if(current==="Error"||waiting||justCalculated){current="0";justCalculated=false}else current=current.length>1?current.slice(0,-1):"0";render()}
function percent(){if(current!=="Error"){current=format(Number(current)/100);render()}}
function handleAction(action){if(action==="clear")clearAll();if(action==="delete")deleteLast();if(action==="percent")percent();if(action==="equals")calculate(true)}
keys.addEventListener("click",event=>{const button=event.target.closest("button");if(!button)return;if(button.dataset.action){handleAction(button.dataset.action);return}const value=button.dataset.value;if(value in symbols)chooseOperator(value);else inputDigit(value)});
document.addEventListener("keydown",event=>{if(/^[0-9.]$/.test(event.key)){inputDigit(event.key);return}const map={"+":"+","-":"−","*":"×","/":"÷"};if(map[event.key]){event.preventDefault();chooseOperator(map[event.key]);return}if(event.key==="Enter"||event.key==="="){event.preventDefault();calculate(true)}else if(event.key==="Backspace"){deleteLast()}else if(event.key==="Escape"){clearAll()}else if(event.key==="%"){percent()}});
render();