/* =========================
   CONFIG / DADOS INICIAIS
   ========================= */
const STORAGE_KEY = 'avantis_itens';
const ADMIN_EMAIL = 'nettolach@gmail.com';
const ADMIN_PASS = 'NettoLACH';

let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {id:1,nome:'Novos cards',desc:'Adicionar cards à página inicial.',preco:80,prazo:1},
  {id:2,nome:'Reestruturação da Home',desc:'Organizar layout e hierarquia visual.',preco:120,prazo:2},
  {id:3,nome:'Acessibilidade',desc:'Melhorar contraste e navegação.',preco:70,prazo:1},
  {id:4,nome:'Layout mobile',desc:'Ajustar interface para celulares.',preco:100,prazo:2},
  {id:5,nome:'Sistema de busca',desc:'Melhorar filtros e pesquisa.',preco:150,prazo:3},
  {id:6,nome:'Desempenho',desc:'Otimizar carregamento das páginas.',preco:120,prazo:2}
];
let nextId = data.length ? Math.max(...data.map(x=>x.id)) + 1 : 7;

/* =========================
   TEMA (CLARO / ESCURO)
   ========================= */
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem('avantis_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click',()=>{
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('avantis_theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(t){
  if(themeToggle) themeToggle.textContent = t === 'dark' ? '☀️' : '🌙';
}

/* =========================
   UTILITÁRIOS
   ========================= */
function fmt(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function save(){localStorage.setItem(STORAGE_KEY, JSON.stringify(data));}
function showToast(m){
  const t=document.getElementById('toast');
  if(t){t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200);}
}

/* =========================
   AUTENTICAÇÃO ADMIN (local)
   ========================= */
function isAdmin(){return sessionStorage.getItem('avantis_admin') === '1';}
function logout(){sessionStorage.removeItem('avantis_admin');location.href='index.html';}

/* =========================
   PÚBLICO (index.html)
   ========================= */
function renderPublic(){
  const itemsEl=document.getElementById('items');
  if(!itemsEl) return;
  const sel = data.filter(x=>x.sel);
  if(data.length===0){
    itemsEl.innerHTML='<div class="empty">Nenhuma melhoria cadastrada ainda.</div>';
  }else{
    itemsEl.innerHTML='';
    data.forEach((it,i)=>{
      const lab=document.createElement('label');
      lab.className='item';
      lab.innerHTML=`
        <input type="checkbox" value="${i}" ${it.sel?'checked':''}>
        <div class="info">
          <span class="name">${esc(it.nome)}</span>
          <span class="desc">${esc(it.desc)}</span>
          <span class="meta">Prazo: ${it.prazo} dia(s)</span>
        </div>
        <span class="price">${fmt(it.preco)}</span>
      `;
      const cb=lab.querySelector('input');
      cb.addEventListener('change',()=>{it.sel=cb.checked;updatePublic();});
      itemsEl.append(lab);
    });
  }
  updatePublic();
}

function updatePublic(){
  const itemsEl=document.getElementById('items');
  if(!itemsEl) return;
  const sel=data.filter(x=>x.sel);
  const total=sel.reduce((s,x)=>s+x.preco,0);
  const prazo=sel.reduce((s,x)=>s+x.prazo,0);
  const countEl=document.getElementById('count');
  const totalEl=document.getElementById('total');
  const prazoEl=document.getElementById('prazo');
  const btnWhats=document.getElementById('btnWhats');
  if(countEl) countEl.textContent=sel.length+' servi\u00e7o(s) selecionado(s)';
  if(totalEl) totalEl.innerHTML='R$ <b>'+fmt(total).replace('R$ ','')+'</b>';
  if(prazoEl) prazoEl.innerHTML='<b>'+prazo+'</b> dia(s)';
  if(btnWhats) btnWhats.disabled=sel.length===0;
}

function resumoTexto(){
  const sel=data.filter(x=>x.sel);
  let t='Ol\u00e1, Netto! Gostaria de solicitar estas melhorias para a Avantis:\n\n';
  sel.forEach(x=>{t+='- '+x.nome+' \u2014 '+fmt(x.preco)+' (prazo: '+x.prazo+' dia(s))\n';});
  if(sel.length){
    const total=sel.reduce((s,x)=>s+x.preco,0);
    const prazo=sel.reduce((s,x)=>s+x.prazo,0);
    t+='\nInvestimento total: '+fmt(total)+'\nPrazo previsto de entrega: '+prazo+' dia(s)\n';
  }
  t+='\nPodemos confirmar o or\u00e7amento?';
  return t;
}

function initPublic(){
  const btnAdd=document.getElementById('btnAdd');
  const btnTxt=document.getElementById('btnTxt');
  const btnPdf=document.getElementById('btnPdf');
  const btnImg=document.getElementById('btnImg');
  const btnWhats=document.getElementById('btnWhats');
  const overlay=document.getElementById('overlay');
  const modal=document.getElementById('modal');
  const btnClose=document.getElementById('btnClose');
  const modalBody=document.getElementById('modalBody');
  const btnCopy=document.getElementById('btnCopy');
  const btnModalWhats=document.getElementById('btnModalWhats');

  renderPublic();

  if(btnAdd){
    btnAdd.addEventListener('click',()=>{
      const nome=document.getElementById('inNome').value.trim();
      const desc=document.getElementById('inDesc').value.trim();
      const preco=parseFloat(document.getElementById('inPreco').value.replace(',','.')||0);
      const prazo=parseInt(document.getElementById('inPrazo').value||0,10);
      if(!nome){document.getElementById('inNome').focus();return;}
      data.push({id:nextId++,nome,desc,preco,prazo,sel:false});
      document.getElementById('inNome').value='';
      document.getElementById('inDesc').value='';
      document.getElementById('inPreco').value='';
      document.getElementById('inPrazo').value='';
      save();
      renderPublic();
      document.getElementById('inNome').focus();
    });
  }

  if(btnTxt){
    btnTxt.addEventListener('click',()=>{
      const sel=data.filter(x=>x.sel);
      if(sel.length===0){showToast('Selecione ao menos um item');return;}
      const blob=new Blob([resumoTexto()],{type:'text/plain;charset=utf-8'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');a.href=url;a.download='orcamento-avantis.txt';a.click();URL.revokeObjectURL(url);
    });
  }

  if(btnPdf){
    btnPdf.addEventListener('click',()=>{
      const sel=data.filter(x=>x.sel);
      if(sel.length===0){showToast('Selecione ao menos um item');return;}
      const {jsPDF}=window.jspdf||{};
      if(!jsPDF){showToast('PDF indisponível');return;}
      const doc=new jsPDF();
      doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text('Avantis - Or\u00e7amento de Melhorias',20,20);
      doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text('Proposta preparada por Netto para Felipe',20,32);
      let y=44;
      sel.forEach(x=>{doc.text('- '+x.nome+' \u2014 '+fmt(x.preco)+' (prazo: '+x.prazo+' dia(s))',20,y);y+=7;});
      const total=sel.reduce((s,x)=>s+x.preco,0);const prazo=sel.reduce((s,x)=>s+x.prazo,0);
      doc.setFont('helvetica','bold');doc.text('Investimento total: '+fmt(total),20,y+4);doc.text('Prazo previsto: '+prazo+' dia(s)',20,y+11);
      doc.save('orcamento-avantis.pdf');
    });
  }

  if(btnImg){
    btnImg.addEventListener('click',async()=>{
      const sel=data.filter(x=>x.sel);
      if(sel.length===0){showToast('Selecione ao menos um item');return;}
      showToast('Gerando imagem...');
      try{
        const node=document.querySelector('.container');
        const canvas=await html2canvas(node,{backgroundColor:'#ffffff',scale:2,logging:false,useCORS:true});
        const url=canvas.toDataURL('image/png');
        const a=document.createElement('a');a.href=url;a.download='orcamento-avantis.png';a.click();
        showToast('Imagem salva!');
      }catch(e){showToast('N\u00e3o foi poss\u00edvel gerar imagem');}
    });
  }

  if(btnWhats){
    btnWhats.addEventListener('click',()=>{
      const sel=data.filter(x=>x.sel);
      if(sel.length===0)return;
      if(modalBody) modalBody.textContent=resumoTexto();
      if(overlay){overlay.style.display='flex';}
      if(modal){modal.style.display='block';}
    });
  }

  if(btnClose){
    btnClose.addEventListener('click',()=>{if(overlay)overlay.style.display='none';if(modal)modal.style.display='none';});
  }
  if(overlay){
    overlay.addEventListener('click',()=>{overlay.style.display='none';if(modal)modal.style.display='none';});
  }
  if(btnCopy){
    btnCopy.addEventListener('click',()=>{
      navigator.clipboard.writeText(resumoTexto()).then(()=>showToast('Copiado!'));
    });
  }
  if(btnModalWhats){
    btnModalWhats.addEventListener('click',()=>{
      window.open('https://wa.me/?text='+encodeURIComponent(resumoTexto()),'_blank','noopener,noreferrer');
      if(overlay)overlay.style.display='none';if(modal)modal.style.display='none';
    });
  }
}

/* =========================
   ADMIN (admin.html)
   ========================= */
function renderAdmin(){
  const list=document.getElementById('adminList');
  if(!list) return;
  list.innerHTML='';
  data.forEach(it=>{
    const row=document.createElement('div');
    row.className='admin-item';
    row.innerHTML=`
      <div class="info">
        <span class="name">${esc(it.nome)}</span>
        <span class="meta">${esc(it.desc)} \u00b7 R$ ${it.preco.toFixed(2)} \u00b7 ${it.prazo} dia(s)</span>
      </div>
      <span class="price">${fmt(it.preco)}</span>
      <div class="admin-actions">
        <button class="btn-icon" onclick="app.editItem(${it.id})" title="Editar">\u270e</button>
        <button class="btn-icon btn-del" onclick="app.delItem(${it.id})" title="Excluir">\u00d7</button>
      </div>
    `;
    list.append(row);
  });
}

window.app = {
  addItem(){
    const nome=document.getElementById('inNome').value.trim();
    const desc=document.getElementById('inDesc').value.trim();
    const preco=parseFloat(document.getElementById('inPreco').value.replace(',','.')||0);
    const prazo=parseInt(document.getElementById('inPrazo').value||0,10);
    if(!nome){showToast('Informe o nome');document.getElementById('inNome').focus();return;}
    data.push({id:nextId++,nome,desc,preco,prazo,sel:false});
    save();
    this.clearForm();
    renderAdmin();
    showToast('Item adicionado');
  },
  clearForm(){
    document.getElementById('inNome').value='';
    document.getElementById('inDesc').value='';
    document.getElementById('inPreco').value='';
    document.getElementById('inPrazo').value='';
  },
  editItem(id){
    const it=data.find(x=>x.id===id);
    if(!it) return;
    const nome=prompt('Nome da melhoria:',it.nome);
    if(nome===null) return;
    const desc=prompt('Descri\u00e7\u00e3o:',it.desc);
    if(desc===null) return;
    const preco=parseFloat(prompt('Pre\u00e7o (R$):',it.preco));
    const prazo=parseInt(prompt('Prazo (dias):',it.prazo));
    if(isNaN(preco)||isNaN(prazo)){showToast('Valores inv\u00e1lidos');return;}
    it.nome=nome;it.desc=desc;it.preco=preco;it.prazo=prazo;
    save();renderAdmin();showToast('Item atualizado');
  },
  delItem(id){
    if(!confirm('Excluir esta melhoria?')) return;
    data=data.filter(x=>x.id!==id);
    save();renderAdmin();showToast('Item excluído');
  }
};

function initAdmin(){
  // Login
  const loginForm=document.getElementById('loginForm');
  const adminArea=document.getElementById('adminArea');
  const btnLogout=document.getElementById('btnLogout');

  if(isAdmin()){
    if(loginForm)loginForm.classList.add('hidden');
    if(adminArea)adminArea.classList.remove('hidden');
    renderAdmin();
  }

  if(loginForm){
    loginForm.addEventListener('submit',(e)=>{
      e.preventDefault();
      const email=document.getElementById('loginEmail').value.trim();
      const pass=document.getElementById('loginPass').value;
      if(email===ADMIN_EMAIL && pass===ADMIN_PASS){
        sessionStorage.setItem('avantis_admin','1');
        loginForm.classList.add('hidden');
        adminArea.classList.remove('hidden');
        renderAdmin();
      }else{
        showToast('E-mail ou senha inv\u00e1lidos');
      }
    });
  }

  const btnAddAdmin=document.getElementById('btnAddAdmin');
  if(btnAddAdmin){
    btnAddAdmin.addEventListener('click',()=>window.app.addItem());
  }
  if(btnLogout){
    btnLogout.addEventListener('click',logout);
  }
  const btnBackPublic=document.getElementById('btnBackPublic');
  if(btnBackPublic){
    btnBackPublic.addEventListener('click',()=>{location.href='index.html';});
  }
}

/* =========================
   BOOT
   ========================= */
document.addEventListener('DOMContentLoaded',()=>{
  if(document.getElementById('items')) initPublic();
  if(document.getElementById('loginForm') || document.getElementById('adminArea')) initAdmin();
});
