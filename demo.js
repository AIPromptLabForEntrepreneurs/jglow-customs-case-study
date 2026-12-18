const nodes = [["Discover", "A driver explores lighting and interior services."], ["Compare", "The driver reviews examples and distinguishes concepts from completed work."], ["Plan", "Service guidance helps identify vehicle details relevant to an inquiry."], ["Contact", "The website directs the driver to the shop for a quote."]];
const buttons = [...document.querySelectorAll('.step')];
const title = document.querySelector('#step-title');
const copy = document.querySelector('#step-copy');
function selectStep(i) {
 if (!nodes[i]) return;
 buttons.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===i)));
 title.textContent=nodes[i][0]; copy.textContent=nodes[i][1];
}
buttons.forEach((button,i)=>button.addEventListener('click',()=>selectStep(i)));
selectStep(0);
