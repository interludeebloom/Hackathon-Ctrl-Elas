import { useState } from 'react'
import { box, button, field, heading, initials, personalData, primary, share } from './ui'

const kinds = ['Publicação','Projeto','Conquista','Experiência profissional','Pedido de indicação','Oferta de indicação','Evento ou oportunidade','Alerta de acessibilidade'] as const
const tagColors: Record<string,{on:string;off:string;badge:string}> = {
  'Publicação': {
    on: 'border-[#315f86] bg-[#315f86] text-white shadow-md shadow-[#315f86]/25',
    off: 'border-[#315f86]/35 bg-[#dceaf4]/70 text-[#234866] hover:border-[#315f86] hover:bg-[#dceaf4]',
    badge: 'bg-[#dceaf4] text-[#234866]',
  },
  'Projeto': {
    on: 'border-[#6b3fa0] bg-[#6b3fa0] text-white shadow-md shadow-[#6b3fa0]/25',
    off: 'border-[#6b3fa0]/35 bg-[#ede5f8]/70 text-[#4c2878] hover:border-[#6b3fa0] hover:bg-[#ede5f8]',
    badge: 'bg-[#ede5f8] text-[#4c2878]',
  },
  'Conquista': {
    on: 'border-[#9a5b08] bg-[#9a5b08] text-white shadow-md shadow-[#9a5b08]/25',
    off: 'border-[#9a5b08]/35 bg-[#fef3c7]/80 text-[#784304] hover:border-[#9a5b08] hover:bg-[#fef3c7]',
    badge: 'bg-[#fef3c7] text-[#784304]',
  },
  'Experiência profissional': {
    on: 'border-[#0f766e] bg-[#0f766e] text-white shadow-md shadow-[#0f766e]/25',
    off: 'border-[#0f766e]/35 bg-[#ccfbf1]/70 text-[#115e59] hover:border-[#0f766e] hover:bg-[#ccfbf1]',
    badge: 'bg-[#ccfbf1] text-[#115e59]',
  },
  'Pedido de indicação': {
    on: 'border-[#9d3b64] bg-[#9d3b64] text-white shadow-md shadow-[#9d3b64]/25',
    off: 'border-[#9d3b64]/35 bg-[#f7e1ea]/75 text-[#7a294b] hover:border-[#9d3b64] hover:bg-[#f7e1ea]',
    badge: 'bg-[#f7e1ea] text-[#7a294b]',
  },
  'Oferta de indicação': {
    on: 'border-[#157347] bg-[#157347] text-white shadow-md shadow-[#157347]/25',
    off: 'border-[#157347]/35 bg-[#dcfce7]/75 text-[#14532d] hover:border-[#157347] hover:bg-[#dcfce7]',
    badge: 'bg-[#dcfce7] text-[#14532d]',
  },
  'Evento ou oportunidade': {
    on: 'border-[#4338ca] bg-[#4338ca] text-white shadow-md shadow-[#4338ca]/25',
    off: 'border-[#4338ca]/35 bg-[#e0e7ff]/75 text-[#312e81] hover:border-[#4338ca] hover:bg-[#e0e7ff]',
    badge: 'bg-[#e0e7ff] text-[#312e81]',
  },
  'Alerta de acessibilidade': {
    on: 'border-[#b93815] bg-[#b93815] text-white shadow-md shadow-[#b93815]/25',
    off: 'border-[#b93815]/35 bg-[#ffedd5]/80 text-[#9a2e11] hover:border-[#b93815] hover:bg-[#ffedd5]',
    badge: 'bg-[#ffedd5] text-[#9a2e11]',
  },
}
export type Post = { id:number; name:string; role:string; kind:string; tags?:string[]; date:string; text:string; likes:number; comments:string[]; liked?:boolean; saved?:boolean; media?:{url:string;video:boolean;alt:string;captions?:string}; link?:{label:string;url:string}; art?:string }
const post = (id:number,name:string,role:string,kind:string,date:string,text:string,likes:number,comments:string[]=[],art?:string,media?:Post['media'],link?:Post['link']):Post => ({id,name,role,kind,date,text,likes,comments,art,media,link})

const iconBtn = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 font-bold transition hover:bg-[var(--tint)] hover:text-[var(--rose)] aria-pressed:border-[var(--rose)] aria-pressed:bg-[var(--rose-soft)] aria-pressed:text-[var(--rose)]'
function Icon({d,fill}:{d:string;fill?:boolean}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill={fill?'currentColor':'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>
}

export const seed: Post[] = [
  post(
    7,
    'Camila Ferreira',
    'Educadora digital · mulher PcD',
    'Publicação',
    '06/12/2026',
    'Leitura inspiradora para começar a semana! A matéria do Ministério das Comunicações mostra como o acesso à tecnologia, à capacitação digital e à conectividade fortalece a autonomia financeira das mulheres, amplia nossas vozes e ajuda a reduzir desigualdades históricas. Quando a tecnologia é acessível, ela abre caminhos reais.',
    27,
    ['Larissa: Que foto linda! Capacitação acessível muda trajetórias inteiras.','Paula: Obrigada por compartilhar, vou levar essa referência para a equipe.'],
    undefined,
    { url:'/post-inclusao-digital.jpg', video:false, alt:'Grupo de mulheres sorrindo reunidas em uma sala de informática, acompanhando uma participante sentada em frente ao computador.' },
    { label:'Inclusão digital de mulheres fortalece a autonomia feminina, amplia vozes e reduz desigualdades históricas · gov.br', url:'https://www.gov.br/mcom/pt-br/noticias/2026/marco/inclusao-digital-de-mulheres-fortalece-a-autonomia-feminina-amplia-vozes-e-reduz-desigualdades-historicas' }
  ),
  post(
    8,
    'Marina Costa',
    'Desenvolvedora front-end',
    'Projeto',
    '05/12/2026',
    'Montei meu vision board para os próximos meses: manter a rotina de estudos organizada, evoluir na programação, cuidar da minha fé, celebrar cada conquista com leveza e construir meu espaço com autonomia. Visualizar onde queremos chegar ajuda muito a manter o foco no dia a dia. Mais alguém aqui também faz quadro dos sonhos?',
    34,
    ['Bianca: Amei o código ali no topo! O meu também tem metas de carreira e descanso.','Joana: Fazer vision board me ajudou muito a celebrar as pequenas vitórias.'],
    undefined,
    { url:'/post-visionboard.jpg', video:false, alt:'Vision board em formato de colagem com mesa de estudos organizada, nascer do sol no mar, tela com código de programação, silhueta de casal, interior de uma igreja, mulher saltando feliz e fachada acolhedora com janela e porta de madeira.' }
  ),
  post(1,'Larissa Monteiro','Designer de produto · mulher PcD','Projeto','04/12/2026','Atualizei meu portfólio com um guia de contraste e tipografia para pequenos negócios, pensado também para quem tem baixa visão.',14,['Joana: O guia faz toda a diferença!'],'Três estudos de marca em azul e rosa'),
  post(2,'Bianca Rocha','Analista de dados','Conquista','03/12/2026','Concluí minha primeira certificação em análise de dados. Obrigada a quem estudou comigo.',32),
  post(3,'Joana Alves','Redatora e revisora · mulher PcD','Experiência profissional','02/12/2026','Pedi que os combinados das reuniões fossem registrados por escrito e a equipe adotou para todo mundo. Foi uma experiência muito positiva.',21,['Renata: Pauta enviada antes também ajuda muito.']),
  post(4,'Integrante anônima','Identidade protegida','Alerta de acessibilidade','30/11/2026','Em um processo seletivo, a plataforma de teste não funcionava com leitor de tela. Pergunte sobre o formato do teste antes. Não identificamos empresa nem pessoas neste relato.',18),
  post(5,'Renata Lima','Mentora da comunidade','Oferta de indicação','29/11/2026','Posso indicar duas profissionais de atendimento para uma seleção por texto. Comente se quiser saber mais.',9),
  post(6,'Paula Nunes','Líder de design','Evento ou oportunidade','27/11/2026','Minha equipe abriu uma vaga remota de design. A entrevista pode ser por texto ou vídeo com legendas.',11),
]

export default function Feed({active,name,photo,go}:{active:boolean;name:string;photo:string;go:(v:string)=>void}) {
  const [posts,setPosts] = useState(seed)
  const [filter,setFilter] = useState('Tudo')
  const [text,setText] = useState('')
  const [kind,setKind] = useState<string>('Publicação')
  const [media,setMedia] = useState<Post['media']>()
  const [anonymous,setAnonymous] = useState(false)
  const [error,setError] = useState('')
  const [opened,setOpened] = useState<number|null>(null)
  const [comment,setComment] = useState('')
  const [message,setMessage] = useState('')
  const [reset,setReset] = useState(0)
  const update = (id:number,fn:(p:Post)=>Post) => setPosts(c=>c.map(p=>p.id===id?fn(p):p))
  const shown = posts.filter(p=>filter==='Tudo'||(filter==='Salvos'?p.saved:(p.tags??[p.kind]).includes(filter)))
  function publish() {
    const found = personalData(`${text} ${media?.alt??''}`)
    if (found) { setError(`O texto parece conter ${found}. Apague para proteger a privacidade.`); return }
    if (!text.trim()) { setError('Escreva o texto da publicação.'); return }
    if (media&&!media.alt.trim()) { setError('Descreva a imagem ou o vídeo, para quem usa leitor de tela.'); return }
    if (media?.video&&!media.captions) { setError('Adicione o arquivo de legendas (.vtt) do vídeo.'); return }
    setPosts(c=>[{id:Date.now(),name:anonymous?'Integrante anônima':name,role:anonymous?'Identidade protegida':'Integrante da comunidade',kind,date:new Date().toLocaleDateString('pt-BR'),text:text.trim(),likes:0,comments:[],media},...c])
    setText('');setMedia(undefined);setAnonymous(false);setError('');setKind('Publicação');setFilter('Tudo');setReset(reset+1);setMessage('Publicação adicionada com sucesso.')
  }
  return <div hidden={!active}><div className="grid gap-4">
    <p className="text-[1.15em]">Um espaço para compartilhar experiências, reconhecer talentos e fortalecer outras mulheres.</p>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
    <section aria-label="Publicações" className="grid min-w-0 gap-4">
      <form noValidate className={`${box} grid gap-3`} onSubmit={e=>{e.preventDefault();publish()}}>
        <fieldset className="grid gap-2">
          <legend className={`${heading} mb-1`}><h2>O que você gostaria de compartilhar hoje?</h2></legend>
          <p className="text-[.9em] text-[var(--muted)]">Escolha a tag da sua publicação.</p>
          <div className="flex flex-wrap gap-1.5">{kinds.map(k=>{const on=kind===k;const c=tagColors[k];return <label key={k} className={`group inline-flex min-h-8 cursor-pointer select-none items-center gap-1 rounded-full border px-3 py-1 text-[.8em] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${on?c.on:c.off}`}>
            <input type="radio" name="post-kind" value={k} checked={on} onChange={()=>setKind(k)} className="sr-only"/>
            <span aria-hidden="true" className={on?'':'opacity-60 group-hover:opacity-100'}>{on?'✓':'#'}</span>{k}
          </label>})}</div>
        </fieldset>
        <label className="grid gap-1 font-bold">
          <span className="flex items-baseline justify-between gap-2">
            <span>Sua publicação ({kind.toLowerCase()})</span>
            <span className="text-[.8em] font-normal text-[var(--muted)]">{text.length}/1000</span>
          </span>
          <textarea rows={3} maxLength={1000} className={field} value={text} onChange={e=>{setText(e.target.value);setError('')}}/>
        </label>
        {media&&<div className="grid gap-3 rounded-xl border border-[var(--soft)] bg-[var(--bg)] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[.9em] font-bold">Prévia da mídia</span>
            <button type="button" onClick={()=>{setMedia(undefined);setReset(r=>r+1);setError('')}} className="min-h-11 rounded-lg px-2 text-[.85em] font-semibold text-[var(--rose)] hover:bg-[var(--rose-soft)]">Remover mídia</button>
          </div>
          {media.video?<video controls src={media.url} className="max-h-56 w-full rounded-lg bg-black"/>:<img src={media.url} alt={media.alt||'Prévia da imagem selecionada'} className="max-h-56 w-full rounded-lg object-cover"/>}
          <label className="grid gap-1 font-bold">Descrição da mídia<input className={field} placeholder="Descreva a imagem ou vídeo para leitor de tela" value={media.alt} onChange={e=>{setMedia({...media,alt:e.target.value});setError('')}}/></label>
          {media.video&&<label className="grid gap-1 font-bold">Legendas do vídeo (arquivo .vtt)<input type="file" accept=".vtt" className={field} onChange={e=>{const f=e.target.files?.[0];setMedia({...media,captions:f?URL.createObjectURL(f):undefined});setError('')}}/></label>}
        </div>}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[.9em] font-semibold transition hover:bg-[var(--tint)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)]">
              <input key={reset} type="file" accept="image/*,video/*" className="sr-only" onChange={e=>{const f=e.target.files?.[0];setMedia(f?{url:URL.createObjectURL(f),video:f.type.startsWith('video'),alt:''}:undefined);setError('')}}/>
              <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
              {media?'Trocar mídia':'Adicionar mídia'}
            </label>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[.95em]"><input type="checkbox" className="size-5 accent-[var(--accent)]" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)}/>Publicar sem me identificar</label>
          </div>
          <button className={primary}>Publicar</button>
        </div>
        <p className="text-[.85em] text-[var(--muted)]">Não cite nomes, contatos ou diagnósticos. Alertas não devem expor pessoas. Todas as publicações contam com moderação humana.</p>
        {error&&<p role="alert" className="font-bold text-[var(--rose)]">{error}</p>}
      </form>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <p role="status" className="font-semibold text-[var(--muted)]">{shown.length} {shown.length===1?'publicação':'publicações'}{filter!=='Tudo'?` em ${filter}`:''}.{message?` ${message}`:''}</p>
        <div className="flex items-center gap-2">
          {filter!=='Tudo'&&<button type="button" onClick={()=>{setFilter('Tudo');setMessage('')}} className="min-h-11 rounded-lg px-2 text-[.9em] font-semibold text-[var(--accent)] underline underline-offset-4 hover:bg-[var(--tint)]">Limpar</button>}
          <label className="flex items-center gap-2 font-bold"><span className="text-[.95em]">Mostrar</span><select className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-normal" value={filter} onChange={e=>{setFilter(e.target.value);setMessage('')}}>{['Tudo',...kinds,'Salvos'].map(k=><option key={k}>{k}</option>)}</select></label>
        </div>
      </div>
      {!shown.length&&<p className={box}>Nenhuma publicação aqui. Escolha outro filtro.</p>}
      {shown.map(p=><article key={p.id} className={`${box} grid min-w-0 gap-3 break-words`}>
        <header className="flex flex-wrap items-center gap-3">{photo&&p.name===name?<img src={photo} alt="" className="size-12 rounded-full object-cover"/>:<span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--blue-soft)] font-bold text-[var(--blue)]">{initials(p.name)}</span>}<div className="min-w-0 flex-1"><h3 className="font-bold">{p.name}</h3><p className="text-[var(--muted)]">{p.role} · {p.date}</p></div><ul aria-label="Tags" className="flex flex-wrap gap-1">{(p.tags??[p.kind]).map(t=><li key={t}><button type="button" title={`Filtrar por ${t}`} onClick={()=>{setFilter(t);setMessage(`Filtrado por ${t}.`)}} className={`rounded-full px-2.5 py-0.5 text-[.75em] font-semibold transition hover:brightness-95 ${tagColors[t]?.badge??'bg-[var(--rose-soft)] text-[var(--rose)]'}`}><span aria-hidden="true" className="opacity-60">#</span>{t}</button></li>)}</ul></header>
        <p className="whitespace-pre-wrap leading-relaxed">{p.text}</p>
        {p.link&&<a href={p.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[var(--soft)] bg-[var(--bg)] px-3.5 py-2.5 text-[.9em] font-semibold text-[var(--accent)] transition hover:bg-[var(--tint)] hover:underline"><span aria-hidden="true">↗</span><span>{p.link.label}</span></a>}
        {p.art&&<svg role="img" aria-label={p.art} viewBox="0 0 600 200" className="w-full rounded-xl bg-[var(--surface)]"><rect width="190" height="200" fill="#315f86"/><rect x="205" width="190" height="200" fill="#f1dfe6"/><rect x="410" width="190" height="200" fill="#87445f"/><circle cx="95" cy="100" r="46" fill="#dceaf4"/><path d="M255 140 300 55l45 85z" fill="#87445f"/><rect x="460" y="55" width="90" height="90" rx="26" fill="#f1dfe6"/></svg>}
        {media_(p)}
        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--soft)] pt-3"><button className={iconBtn} aria-label="Curtir" title="Curtir" aria-pressed={!!p.liked} onClick={()=>update(p.id,x=>({...x,liked:!x.liked,likes:x.likes+(x.liked?-1:1)}))}><Icon d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 4.5 2.6C12 6.1 13.500 5 15.500 5 19 5 20.800 8.600 19.500 11.800 19.500 11.800 12 21 12 21z" fill={!!p.liked}/><span aria-hidden="true">{p.likes}</span></button><button className={iconBtn} aria-label={`Comentar (${p.comments.length} comentários)`} title="Comentar" aria-expanded={opened===p.id} onClick={()=>{setOpened(opened===p.id?null:p.id);setComment('')}}><Icon d="M21 12a8 8 0 0 1-11.800 7L3 20.500l1.500-5.200A8 8 0 1 1 21 12z"/><span aria-hidden="true">{p.comments.length}</span></button><button className={iconBtn} aria-label="Compartilhar" title="Compartilhar" onClick={async()=>setMessage(await share(`${p.name}: ${p.text}`))}><Icon d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></button><button className={iconBtn} aria-label="Salvar" title="Salvar" aria-pressed={!!p.saved} onClick={()=>update(p.id,x=>({...x,saved:!x.saved}))}><Icon d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" fill={!!p.saved}/></button><button className="ml-auto min-h-11 px-2 text-[.75em] text-[var(--muted)] underline-offset-2 hover:text-[var(--text)] hover:underline" onClick={()=>setMessage('Denúncia recebida. Nossa equipe irá analisar a publicação.')}>Denunciar</button></div>
        {opened===p.id&&<div className="grid gap-3">{p.comments.length?<ul className="grid gap-2">{p.comments.map((c,i)=><li key={i} className="rounded-lg bg-[var(--blue-soft)] p-3">{c}</li>)}</ul>:<p>Ainda não há comentários.</p>}<form className="grid gap-2" onSubmit={e=>{e.preventDefault();if(!comment.trim())return;const found=personalData(comment);if(found){setMessage(`O comentário parece conter ${found}.`);return}update(p.id,x=>({...x,comments:[...x.comments,`Você: ${comment.trim()}`]}));setComment('')}}><label className="grid gap-1 font-bold">Seu comentário<input required maxLength={300} className={field} value={comment} onChange={e=>setComment(e.target.value)}/></label><button className={`${button} justify-self-start`}>Enviar comentário</button></form></div>}
      </article>)}
    </section>
    <aside className={`${box} grid gap-3 lg:sticky lg:top-24`}><h2 className={heading}>Fortaleça a rede</h2><p>Indique uma mulher ou recomende uma empresa.</p><button className={button} onClick={()=>go('Indicações')}>Indique e fortaleça</button></aside>
  </div></div></div>
}

function media_(p:Post) {
  if (!p.media) return null
  return p.media.video?<video controls aria-label={p.media.alt} src={p.media.url} className="w-full rounded-xl"><track default kind="captions" srcLang="pt-BR" label="Português" src={p.media.captions}/></video>:<img src={p.media.url} alt={p.media.alt} className="max-h-[28rem] w-full rounded-xl object-cover"/>
}
