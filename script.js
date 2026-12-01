(function(){
  var root=document.documentElement,tb=document.getElementById('theme');
  tb.onclick=function(){
    var dark=(root.dataset.theme==='dark')||(!root.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches);
    root.dataset.theme=dark?'light':'dark';
  };
  var boxes=document.querySelectorAll('#checks input'),sc=document.getElementById('score');
  function upd(){var n=0;boxes.forEach(function(b){if(b.checked)n++});
    sc.textContent=n===0?'':n+' de '+boxes.length+' hábitos já fazem parte da sua rotina.'+(n===boxes.length?' Parabéns!':'');}
  boxes.forEach(function(b){b.onchange=upd});

  var Q=[
   {q:'Onde a inteligência artificial realmente “mora”?',o:['Dentro do seu celular','Em data centers com servidores físicos','Em lugar nenhum, é só um programa'],a:1,e:'A IA roda em servidores instalados em data centers. O celular só envia o pedido e mostra a resposta.'},
   {q:'Por que data centers consomem tanta eletricidade?',o:['Para processar dados e manter os equipamentos refrigerados','Apenas para iluminar os prédios','Porque ficam desligados e ligam sob demanda'],a:0,e:'Processamento e refrigeração funcionam o tempo todo e somam a demanda de energia.'},
   {q:'Como a água pode entrar no funcionamento de um data center?',o:['Como ingrediente dos chips','Em alguns sistemas de refrigeração','Só para limpeza do chão'],a:1,e:'Alguns projetos usam água para resfriar servidores. Outros usam ar ou outras soluções.'},
   {q:'Qual atitude ajuda a reduzir o lixo eletrônico?',o:['Trocar de celular a cada lançamento','Jogar baterias no lixo comum','Consertar e prolongar a vida útil dos aparelhos'],a:2,e:'Quanto mais tempo um aparelho é usado, menos resíduo e menos extração de recursos.'},
   {q:'Qual é o melhor destino para um eletrônico que não funciona mais?',o:['Ponto de coleta ou logística reversa','Terreno baldio','Lixo comum'],a:0,e:'Pontos de coleta encaminham os materiais para reciclagem e tratamento adequados.'}
  ],i=0,pts=0,done=false;
  var qn=document.getElementById('qn'),qt=document.getElementById('qt'),op=document.getElementById('opts'),
      fb=document.getElementById('fb'),nx=document.getElementById('next'),pe=document.getElementById('pts');
  function show(){
    var c=Q[i];done=false;qn.textContent='Pergunta '+(i+1)+' de '+Q.length;pe.textContent='Acertos: '+pts;
    qt.textContent=c.q;fb.textContent='';nx.hidden=true;op.innerHTML='';
    c.o.forEach(function(t,k){var b=document.createElement('button');b.textContent=t;b.onclick=function(){pick(k,b)};op.appendChild(b)});
  }
  function pick(k,btn){
    if(done)return;done=true;var c=Q[i],bs=op.children;
    for(var j=0;j<bs.length;j++)bs[j].disabled=true;
    bs[c.a].classList.add('right');
    if(k===c.a){pts++;fb.textContent='Correto. '+c.e}else{btn.classList.add('wrong');fb.textContent='Não foi dessa vez. '+c.e}
    pe.textContent='Acertos: '+pts;
    nx.textContent=i===Q.length-1?'Ver resultado':'Próxima pergunta';nx.hidden=false;
  }
  var finished=false;
  nx.onclick=function(){
    if(finished){i=0;pts=0;finished=false;show();return}
    if(i<Q.length-1){i++;show();return}
    finished=true;
    qn.textContent='Quiz concluído';qt.textContent='Você acertou '+pts+' de '+Q.length+'.';
    op.innerHTML='';fb.textContent=pts>=4?'Você já entende bem a pegada ambiental da tecnologia.':'Releia as seções acima e tente de novo.';
    nx.textContent='Jogar de novo';
  };
  show();
})();