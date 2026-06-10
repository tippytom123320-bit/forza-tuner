
function calculate(){
 const hp=parseFloat(document.getElementById('hp').value);
 const weight=parseFloat(document.getElementById('weight').value);
 if(!hp||!weight)return;

 const et=(5.825*Math.pow(weight/hp,1/3)).toFixed(2);
 const trap=(234*Math.pow(hp/weight,1/3)).toFixed(1);

 document.getElementById('results').innerHTML=
 `<div class="card">
 <h3>Results</h3>
 <p>1/4 Mile: ${et}s</p>
 <p>Trap Speed: ${trap} mph</p>
 </div>`;
}

function saveBuild(){
 const hp=document.getElementById('hp').value;
 const weight=document.getElementById('weight').value;
 const drive=document.getElementById('drive').value;

 const builds=JSON.parse(localStorage.getItem('builds')||'[]');
 builds.push({hp,weight,drive});
 localStorage.setItem('builds',JSON.stringify(builds));
 loadGarage();
}

function loadGarage(){
 const builds=JSON.parse(localStorage.getItem('builds')||'[]');
 document.getElementById('garage').innerHTML=
 '<h2>Garage</h2>'+builds.map(b=>
 `<div class="card">${b.drive} | ${b.hp} HP | ${b.weight} lbs</div>`
 ).join('');
}

loadGarage();
