// ------------------------
// Função para animar contadores
// ------------------------
function animateValue(id, start, end, duration) {
    let obj = document.getElementById(id);
    let range = end - start;
    if(range === 0) return;
    let current = start;
    let increment = end > start ? 1 : -1;
    let stepTime = Math.abs(Math.floor(duration / range));
    let timer = setInterval(() => {
      current += increment;
      obj.textContent = current;
      if (current === end) clearInterval(timer);
    }, stepTime);
  }
  
  // ------------------------
  // Dados simulados
  // ------------------------
  const dashboardData = {
    vendasPorMes: {
      Jan: [12, 19, 3, 5, 2, 3],
      Fev: [15, 10, 8, 12, 6, 7],
      Mar: [8, 15, 11, 6, 4, 9],
      Abr: [20, 12, 14, 9, 3, 6],
      Mai: [5, 7, 8, 4, 3, 2],
      Jun: [10, 20, 5, 9, 11, 8]
    },
    usuariosRegiaoPorMes: {
      Jan: [50, 120, 30, 80, 40],
      Fev: [40, 90, 20, 60, 30],
      Mar: [60, 140, 45, 100, 55],
      Abr: [55, 110, 35, 70, 25],
      Mai: [30, 70, 15, 50, 20],
      Jun: [70, 160, 60, 120, 65]
    },
    cardsPorMes: {
      Jan: {usuarios: 120, vendas: 85, tarefas: 50},
      Fev: {usuarios: 90, vendas: 60, tarefas: 40},
      Mar: {usuarios: 140, vendas: 95, tarefas: 70},
      Abr: {usuarios: 110, vendas: 80, tarefas: 55},
      Mai: {usuarios: 70, vendas: 35, tarefas: 25},
      Jun: {usuarios: 160, vendas: 100, tarefas: 80}
    },
    produtosPorSelecao: {
      A: [60, 20, 10, 10],
      B: [25, 40, 15, 20],
      C: [15, 25, 45, 15],
      D: [10, 10, 30, 50]
    },
    vendedoresPorMes: {
      Jan: [
        {nome: 'João', vendas: 25},
        {nome: 'Maria', vendas: 40},
        {nome: 'Carlos', vendas: 10},
        {nome: 'Ana', vendas: 30}
      ],
      Fev: [
        {nome: 'João', vendas: 15},
        {nome: 'Maria', vendas: 25},
        {nome: 'Carlos', vendas: 5},
        {nome: 'Ana', vendas: 20}
      ],
      Mar: [
        {nome: 'João', vendas: 35},
        {nome: 'Maria', vendas: 45},
        {nome: 'Carlos', vendas: 20},
        {nome: 'Ana', vendas: 25}
      ],
      Abr: [
        {nome: 'João', vendas: 18},
        {nome: 'Maria', vendas: 28},
        {nome: 'Carlos', vendas: 9},
        {nome: 'Ana', vendas: 22}
      ],
      Mai: [
        {nome: 'João', vendas: 10},
        {nome: 'Maria', vendas: 15},
        {nome: 'Carlos', vendas: 8},
        {nome: 'Ana', vendas: 12}
      ],
      Jun: [
        {nome: 'João', vendas: 50},
        {nome: 'Maria', vendas: 60},
        {nome: 'Carlos', vendas: 30},
        {nome: 'Ana', vendas: 45}
      ]
    }
  };
  
  // ------------------------
  // Inicialização dos gráficos
  // ------------------------
  const salesChart = new Chart(document.getElementById('salesChart').getContext('2d'), {
    type: 'line',
    data: {labels: ['Jan','Fev','Mar','Abr','Mai','Jun'], datasets:[{label:'Vendas', data: dashboardData.vendasPorMes.Jan, backgroundColor:'rgba(26,188,156,0.2)', borderColor:'rgba(26,188,156,1)', borderWidth:2, fill:true, tension:0.3}]},
    options: {responsive:true, plugins:{legend:{display:true, position:'top'}}, scales:{y:{beginAtZero:true}}}
  });
  
  const usersRegionChart = new Chart(document.getElementById('usersRegionChart').getContext('2d'), {
    type: 'bar',
    data: {labels:['Sul','Sudeste','Centro-Oeste','Nordeste','Norte'], datasets:[{label:'Usuários', data: dashboardData.usuariosRegiaoPorMes.Jan, backgroundColor:'rgba(52,152,219,0.6)', borderColor:'rgba(41,128,185,1)', borderWidth:1}]},
    options:{responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}}}
  });
  
  const productsPieChart = new Chart(document.getElementById('productsPieChart').getContext('2d'), {
    type:'pie',
    data:{labels:['Produto A','Produto B','Produto C','Produto D'], datasets:[{data:dashboardData.produtosPorSelecao.A, backgroundColor:['rgba(46,204,113,0.7)','rgba(241,196,15,0.7)','rgba(231,76,60,0.7)','rgba(155,89,182,0.7)'], borderColor:'#fff', borderWidth:2}]},
    options:{responsive:true, plugins:{legend:{display:true, position:'right'}}}
  });
  
  const vendedoresChart = new Chart(document.getElementById('vendedoresChart').getContext('2d'), {
    type:'bar',
    data:{labels:dashboardData.vendedoresPorMes.Jan.map(v=>v.nome), datasets:[{label:'Vendas', data:dashboardData.vendedoresPorMes.Jan.map(v=>v.vendas), backgroundColor:'rgba(155,89,182,0.6)', borderColor:'rgba(142,68,173,1)', borderWidth:1}]},
    options:{indexAxis:'y', responsive:true, plugins:{legend:{display:false}}, scales:{x:{beginAtZero:true}}}
  });
  
  // ------------------------
  // Atualização do Dashboard
  // ------------------------
  function atualizarDashboard(mes, produto='A'){
    // Atualiza cards
    animateValue('user-count', parseInt(document.getElementById('user-count').textContent), dashboardData.cardsPorMes[mes].usuarios, 1000);
    animateValue('sales-count', parseInt(document.getElementById('sales-count').textContent), dashboardData.cardsPorMes[mes].vendas, 1000);
    animateValue('tasks-count', parseInt(document.getElementById('tasks-count').textContent), dashboardData.cardsPorMes[mes].tarefas, 1000);
  
    // Atualiza gráfico de vendas
    salesChart.data.datasets[0].data = dashboardData.vendasPorMes[mes];
    salesChart.update();
  
    // Atualiza gráfico de usuários por região
    usersRegionChart.data.datasets[0].data = dashboardData.usuariosRegiaoPorMes[mes];
    usersRegionChart.update();
  
    // Atualiza gráfico de produtos
    productsPieChart.data.datasets[0].data = dashboardData.produtosPorSelecao[produto];
    productsPieChart.update();
  
    // Atualiza tabela de vendedores
    const tbody = document.querySelector('#vendedoresTable tbody');
    tbody.innerHTML = '';
    const vendedoresOrdenados = [...dashboardData.vendedoresPorMes[mes]].sort((a,b)=>b.vendas - a.vendas);
    vendedoresOrdenados.forEach((v,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${i+1}</td><td>${v.nome}</td><td>${v.vendas}</td>`;
      tbody.appendChild(tr);
    });
  
    // Atualiza gráfico horizontal de vendedores
    vendedoresChart.data.labels = vendedoresOrdenados.map(v=>v.nome);
    vendedoresChart.data.datasets[0].data = vendedoresOrdenados.map(v=>v.vendas);
    vendedoresChart.update();
  }
  
  // ------------------------
  // Inicialização com Janeiro / Produto A
  // ------------------------
  atualizarDashboard('Jan', 'A');
  
  // ------------------------
  // Eventos dos filtros
  // ------------------------
  document.getElementById('monthSelect').addEventListener('change', function(){
    atualizarDashboard(this.value, document.getElementById('productSelect').value);
  });
  
  document.getElementById('productSelect').addEventListener('change', function(){
    atualizarDashboard(document.getElementById('monthSelect').value, this.value);
  });
  