async function loadData() {
  const res = await fetch('./data/tokens.json');
  const data = await res.json();
  return data;
}

function formatUSD(num){
  return new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0}).format(num);
}

function percent(num){ return `${(num*100).toFixed(1)}%`; }

function renderStats(tokens){
  const total = tokens.reduce((sum,t)=> sum + t.valueUSD, 0);
  document.getElementById('totalBalance').textContent = formatUSD(total);

  const top = tokens[0];
  document.getElementById('topPosition').textContent = `${top.name} (${top.symbol})`;
  document.getElementById('topAllocation').textContent = percent(top.valueUSD/total);
  document.getElementById('holdingCount').textContent = tokens.length;

  const change24 = tokens.reduce((sum,t)=> sum + t.valueUSD * t.change24h, 0)/total;
  const tc = document.getElementById('totalChange');
  tc.textContent = `${(change24*100).toFixed(2)}% 24h`;
  tc.className = 'muted ' + (change24 >= 0 ? 'ok' : 'bad');
}

function renderTable(tokens){
  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = '';

  const query = document.getElementById('search').value.trim().toLowerCase();
  const showFiat = document.getElementById('toggleFiat').checked;

  tokens
    .filter(t => t.symbol.toLowerCase().includes(query) || t.name.toLowerCase().includes(query))
    .forEach(t => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${t.name}</td>
        <td>${t.symbol}</td>
        <td>${t.amount.toLocaleString()}</td>
        <td>${formatUSD(t.priceUSD)}</td>
        <td>${formatUSD(t.valueUSD)}</td>
        <td class="${t.change24h>=0?'ok':'bad'}">${(t.change24h*100).toFixed(2)}%</td>
      `;
      tbody.appendChild(tr);
    });
}

let chart;
function renderChart(tokens){
  const ctx = document.getElementById('allocChart');
  const labels = tokens.map(t => t.symbol);
  const values = tokens.map(t => t.valueUSD);

  if(chart){ chart.destroy(); }
  chart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data: values }]},
    options: {
      plugins: { legend: { display: true, position: 'bottom' }},
      cutout: '60%'
    }
  });
}

async function main(){
  let data = await loadData();

  const sortByValue = () => data.sort((a,b)=> b.valueUSD - a.valueUSD);
  sortByValue();

  renderStats(data);
  renderTable(data);
  renderChart(data);

  document.getElementById('search').addEventListener('input', ()=> renderTable(data));
  document.getElementById('toggleFiat').addEventListener('change', ()=> renderTable(data));
  document.getElementById('refresh').addEventListener('click', async ()=>{
    // For demo purposes, just jitter prices slightly
    data = data.map(t => {
      const jitter = 1 + (Math.random() - 0.5) * 0.04; // ±2%
      const price = t.priceUSD * jitter;
      const value = price * t.amount;
      const change = (Math.random() - 0.5) * 0.1; // ±5%
      return {...t, priceUSD: price, valueUSD: value, change24h: change};
    });
    data.sort((a,b)=> b.valueUSD - a.valueUSD);
    renderStats(data);
    renderTable(data);
    renderChart(data);
  });
}

main();
