/* =========================
   CONFIG / DADOS INICIAIS
   ========================= */
const STORAGE_KEY = 'nexora_itens';
const STORAGE_VERSION_KEY = 'nexora_data_version';
const DATA_VERSION = 2; // Incrementar sempre que alterar data.js
const ADMIN_EMAIL = 'nettolach@gmail.com';
const ADMIN_PASS = 'NettoLACH';

/* Preços por complexidade (fixos pelo desenvolvedor) */
const PRECO = {
  baixo: 15,      // entre 10$ e 20$
  medio: 32,      // entre 25$ e 40$
  alto: 62,       // entre 45$ e 80$
  muitoalto: 160, // entre 120$ e 200$
  adicional: 0    // "Valor a Tratar com o Desenvolvedor"
};

let data = JSON.parse(localStorage.getItem(STORAGE_KEY));
const savedVersion = localStorage.getItem(STORAGE_VERSION_KEY);
if(!data || data.length===0 || savedVersion != DATA_VERSION){
  data = NEXORA_ITENS.map(it => ({...it, sel:false}));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  localStorage.setItem(STORAGE_VERSION_KEY, DATA_VERSION);
}
let nextId = data.length ? Math.max(...data.map(x=>x.id)) + 1 : data.length + 1;

/* =========================
   TEMA (CLARO / ESCURO)
   ========================= */
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem('nexora_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle && themeToggle.addEventListener('click',()=>{
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('nexora_theme', next);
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
function getLabelComplexidade(c){
  const map={baixo:'Baixo',medio:'Médio',alto:'Alto',muitoalto:'Muito Alto'};
  return map[c]||c;
}
function getBadgeClass(c){return 'badge-'+c;}

/* =========================
   AUTENTICAÇÃO ADMIN (local)
   ========================= */
function isAdmin(){return sessionStorage.getItem('nexora_admin') === '1';}
function logout(){sessionStorage.removeItem('nexora_admin');location.href='index.html';}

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
          <span class="meta">Prazo: ${it.prazo} dia(s) · Complexidade: <span class="badge ${getBadgeClass(it.complexidade)}">${getLabelComplexidade(it.complexidade)}</span></span>
        </div>
        <span class="price">${it.complexidade==='adicional'?'Valor a tratar':fmt(it.preco)}</span>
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
  const chkAdicional=document.getElementById('chkAdicional');
  const temAdicional = chkAdicional && chkAdicional.checked;
  const qtd = sel.length + (temAdicional?1:0);
  const total=sel.reduce((s,x)=>s+x.preco,0);
  const prazo=sel.reduce((s,x)=>s+x.prazo,0);
  const countEl=document.getElementById('count');
  const totalEl=document.getElementById('total');
  const prazoEl=document.getElementById('prazo');
  const btnWhats=document.getElementById('btnWhats');
  if(countEl) countEl.textContent=qtd+' servi\u00e7o(s) selecionado(s)';
  if(totalEl) totalEl.innerHTML='R$ <b>'+fmt(total).replace('R$ ','')+'</b>';
  if(prazoEl) prazoEl.innerHTML='<b>'+prazo+'</b> dia(s)';
  if(btnWhats) btnWhats.disabled=qtd===0;
}

function resumoTexto(){
  const sel=data.filter(x=>x.sel);
  const chkAdicional=document.getElementById('chkAdicional');
  const temAdicional = chkAdicional && chkAdicional.checked;
  let t='Ol\u00e1! Gostaria de solicitar estas melhorias para a Nexora:\n\n';
  sel.forEach(x=>{
    const precoTexto = x.complexidade==='adicional' ? 'Valor a tratar' : fmt(x.preco);
    t+='- '+x.nome+' \u2014 '+precoTexto+' (prazo: '+x.prazo+' dia(s), complexidade: '+getLabelComplexidade(x.complexidade)+')\n';
  });
  if(temAdicional){
    t+='- Servi\u00e7o Adicional \u2014 Valor a tratar com o desenvolvedor (prazo a combinar)\n';
  }
  if(sel.length || temAdicional){
    const total=sel.reduce((s,x)=>s+x.preco,0);
    const prazo=sel.reduce((s,x)=>s+x.prazo,0);
    t+='\nInvestimento total: '+fmt(total)+ (temAdicional? ' + Servi\u00e7o Adicional (a tratar)' : '')+'\nPrazo previsto de entrega: '+prazo+' dia(s)\n';
  }
  t+='\nPodemos confirmar o or\u00e7amento?';
  return t;
}

function initPublic(){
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

  const chkAdicional=document.getElementById('chkAdicional');
  if(chkAdicional){
    chkAdicional.addEventListener('change',updatePublic);
  }

  if(btnTxt){
    btnTxt.addEventListener('click',()=>{
      const sel=data.filter(x=>x.sel);
      if(sel.length===0){showToast('Selecione ao menos um item');return;}
      const blob=new Blob([resumoTexto()],{type:'text/plain;charset=utf-8'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');a.href=url;a.download='orcamento-nexora.txt';a.click();URL.revokeObjectURL(url);
    });
  }

  if(btnPdf){
    btnPdf.addEventListener('click',()=>{
      const sel=data.filter(x=>x.sel);
      if(sel.length===0){showToast('Selecione ao menos um item');return;}
      const {jsPDF}=window.jspdf||{};
      if(!jsPDF){showToast('PDF indisponível');return;}
      const doc=new jsPDF();
      doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text('Nexora - Or\u00e7amento de Melhorias',20,20);
      doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text('Proposta preparada pela Nexora para o cliente',20,32);
      let y=44;
      sel.forEach(x=>{
        const precoTexto = x.complexidade==='adicional' ? 'Valor a tratar' : fmt(x.preco);
        doc.text('- '+x.nome+' \u2014 '+precoTexto+' (prazo: '+x.prazo+' dia(s), '+getLabelComplexidade(x.complexidade)+')',20,y);y+=7;
      });
      const total=sel.reduce((s,x)=>s+x.preco,0);const prazo=sel.reduce((s,x)=>s+x.prazo,0);
      doc.setFont('helvetica','bold');doc.text('Investimento total: '+fmt(total),20,y+4);doc.text('Prazo previsto: '+prazo+' dia(s)',20,y+11);
      doc.save('orcamento-nexora.pdf');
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
        const a=document.createElement('a');a.href=url;a.download='orcamento-nexora.png';a.click();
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
    const precoTexto = it.complexidade==='adicional' ? 'Valor a tratar' : fmt(it.preco);
    row.innerHTML=`
      <div class="info">
        <span class="name">${esc(it.nome)}</span>
        <span class="meta">${esc(it.desc)} \u00b7 ${it.prazo} dia(s) \u00b7 Complexidade: ${getLabelComplexidade(it.complexidade)}</span>
      </div>
      <span class="price">${precoTexto}</span>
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
    const prazo=parseInt(document.getElementById('inPrazo').value||0,10);
    const complexidade=document.getElementById('inComplexidade').value;
    const precoCustom=document.getElementById('inPrecoCustom').value.trim();
    if(!nome){showToast('Informe o nome');document.getElementById('inNome').focus();return;}
    let preco=0;
    if(complexidade==='adicional'){
      preco = precoCustom ? parseFloat(precoCustom.replace(',','.')||0) : 0;
    }else{
      preco = PRECO[complexidade]||0;
    }
    data.push({id:nextId++,nome,desc,prazo,complexidade,preco,sel:false});
    save();
    this.clearForm();
    renderAdmin();
    showToast('Item adicionado');
  },
  clearForm(){
    document.getElementById('inNome').value='';
    document.getElementById('inDesc').value='';
    document.getElementById('inPrazo').value='';
    document.getElementById('inComplexidade').value='medio';
    document.getElementById('inPrecoCustom').value='';
    document.getElementById('inPrecoCustom').style.display='none';
  },
  editItem(id){
    const it=data.find(x=>x.id===id);
    if(!it) return;
    const nome=prompt('Nome da melhoria:',it.nome);
    if(nome===null) return;
    const desc=prompt('Descri\u00e7\u00e3o:',it.desc);
    if(desc===null) return;
    const prazo=parseInt(prompt('Prazo (dias):',it.prazo));
    if(isNaN(prazo)){showToast('Prazo inv\u00e1lido');return;}
    const complexidade=prompt('Complexidade (baixo/medio/alto/muitoalto/adicional):',it.complexidade);
    if(complexidade===null) return;
    let preco=it.preco;
    if(complexidade==='adicional'){
      const pc=prompt('Valor personalizado (R$):',it.preco);
      if(pc===null) return;
      preco=parseFloat(pc.replace(',','.')||0);
    }else{
      preco=PRECO[complexidade]||0;
    }
    it.nome=nome;it.desc=desc;it.prazo=prazo;it.complexidade=complexidade;it.preco=preco;
    save();renderAdmin();showToast('Item atualizado');
  },
  delItem(id){
    if(!confirm('Excluir esta melhoria?')) return;
    data=data.filter(x=>x.id!==id);
    save();renderAdmin();showToast('Item excluído');
  },
  toggleAdicional(){
    const c=document.getElementById('inComplexidade').value;
    const pc=document.getElementById('inPrecoCustom');
    if(c==='adicional'){pc.style.display='block';pc.required=true;}else{pc.style.display='none';pc.required=false;}
  }
};

function initAdmin(){
  const loginForm=document.getElementById('loginForm');
  const adminArea=document.getElementById('adminArea');
  const btnLogout=document.getElementById('btnLogout');
  const btnBackPublic=document.getElementById('btnBackPublic');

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
        sessionStorage.setItem('nexora_admin','1');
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
  const inComplexidade=document.getElementById('inComplexidade');
  if(inComplexidade){
    inComplexidade.addEventListener('change',()=>window.app.toggleAdicional());
  }
  if(btnLogout){
    btnLogout.addEventListener('click',logout);
  }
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
