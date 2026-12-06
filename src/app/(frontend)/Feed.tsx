import { useState } from 'react'
import { box, button, field, heading, initials, personalData, primary, share, textButton } from './ui'

const kinds = ['Publicação','Projeto','Conquista','Experiência profissional','Pedido de indicação','Oferta de indicação','Evento ou oportunidade','Alerta de acessibilidade'] as const
export type Post = { id:number; name:string; role:string; kind:string; date:string; text:string; likes:number; comments:string[]; liked?:boolean; saved?:boolean; media?:{url:string;video:boolean;alt:string;captions?:string}; art?:string }
const post = (id:number,name:string,role:string,kind:string,date:string,text:string,likes:number,comments:string[]=[],art?:string):Post => ({id,name,role,kind,date,text,likes,comments,art})

export const seed: Post[] = [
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
  const shown = posts.filter(p=>filter==='Tudo'||(filter==='Salvos'?p.saved:p.kind===filter))
  function publish() {
    const found = personalData(`${text} ${media?.alt??''}`)
    if (found) { setError(`O texto parece conter ${found}. Apague para proteger a privacidade.`); return }
    if (!text.trim()) { setError('Escreva o texto da publicação.'); return }
    if (media&&!media.alt.trim()) { setError('Descreva a imagem ou o vídeo, para quem usa leitor de tela.'); return }
    if (media?.video&&!media.captions) { setError('Adicione o arquivo de legendas (.vtt) do vídeo.'); return }
    setPosts(c=>[{id:Date.now(),name:anonymous?'Integrante anônima':name,role:anonymous?'Identidade protegida':'Integrante da comunidade',kind,date:new Date().toLocaleDateString('pt-BR'),text:text.trim(),likes:0,comments:[],media},...c])
    setText('');setMedia(undefined);setAnonymous(false);setError('');setKind('Publicação');setFilter('Tudo');setReset(reset+1);setMessage('Publicação adicionada nesta sessão.')
  }
  return <div hidden={!active}><div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
    <section aria-label="Publicações" className="grid min-w-0 gap-4">
      <p className="text-[1.15em]">Um espaço para compartilhar experiências, reconhecer talentos e fortalecer outras mulheres.</p>
      <form noValidate className={`${box} grid gap-3`} onSubmit={e=>{e.preventDefault();publish()}}>
        <h2 className={heading}>O que você gostaria de compartilhar hoje?</h2>
        <div className="flex flex-wrap gap-2">{kinds.map(k=><button type="button" key={k} className={`${button} ${kind===k?'!bg-[var(--rose-soft)] underline underline-offset-4':''}`} aria-pressed={kind===k} onClick={()=>setKind(k)}>{k}</button>)}</div>
        <label className="grid gap-1 font-bold">Sua publicação ({kind.toLowerCase()})<textarea rows={3} maxLength={1000} className={field} value={text} onChange={e=>{setText(e.target.value);setError('')}}/></label>
        <label className="grid gap-1 font-bold">Adicionar imagem ou vídeo (opcional)<input key={reset} type="file" accept="image/*,video/*" className={field} onChange={e=>{const f=e.target.files?.[0];setMedia(f?{url:URL.createObjectURL(f),video:f.type.startsWith('video'),alt:''}:undefined)}}/></label>
        {media&&<label className="grid gap-1 font-bold">Descrição da mídia<input className={field} value={media.alt} onChange={e=>setMedia({...media,alt:e.target.value})}/></label>}
        {media?.video&&<label className="grid gap-1 font-bold">Legendas do vídeo (arquivo .vtt)<input type="file" accept=".vtt" className={field} onChange={e=>{const f=e.target.files?.[0];setMedia({...media,captions:f?URL.createObjectURL(f):undefined})}}/></label>}
        <label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)}/>Publicar sem me identificar</label>
        <p className="text-[var(--muted)]">Não cite nomes, contatos ou diagnósticos. Alertas não devem expor pessoas. A moderação humana está prevista.</p>
        {error&&<p role="alert" className="font-bold text-[var(--rose)]">{error}</p>}
        <button className={`${primary} justify-self-start`}>Publicar</button>
      </form>
      <label className="grid max-w-sm gap-1 font-bold">Mostrar<select className={field} value={filter} onChange={e=>setFilter(e.target.value)}>{['Tudo',...kinds,'Salvos'].map(k=><option key={k}>{k}</option>)}</select></label>
      <p role="status">{shown.length} {shown.length===1?'publicação':'publicações'}. {message}</p>
      {!shown.length&&<p className={box}>Nenhuma publicação aqui. Escolha outro filtro.</p>}
      {shown.map(p=><article key={p.id} className={`${box} grid min-w-0 gap-3 break-words`}>
        <header className="flex flex-wrap items-center gap-3">{photo&&p.name===name?<img src={photo} alt="" className="size-12 rounded-full object-cover"/>:<span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--blue-soft)] font-bold text-[var(--blue)]">{initials(p.name)}</span>}<div className="min-w-0 flex-1"><h3 className="font-bold">{p.name}</h3><p className="text-[var(--muted)]">{p.role} · {p.date}</p></div><span className="rounded-md bg-[var(--rose-soft)] px-2 py-1 text-[.85em] font-bold text-[var(--rose)]">{p.kind}</span></header>
        <p className="whitespace-pre-wrap leading-relaxed">{p.text}</p>
        {p.art&&<svg role="img" aria-label={`Imagem de exemplo: ${p.art}`} viewBox="0 0 600 200" className="w-full rounded-xl bg-[var(--surface)]"><rect width="190" height="200" fill="#315f86"/><rect x="205" width="190" height="200" fill="#f1dfe6"/><rect x="410" width="190" height="200" fill="#87445f"/><circle cx="95" cy="100" r="46" fill="#dceaf4"/><path d="M255 140 300 55l45 85z" fill="#87445f"/><rect x="460" y="55" width="90" height="90" rx="26" fill="#f1dfe6"/></svg>}
        {media_(p)}
        <div className="flex flex-wrap gap-2 border-t border-[var(--soft)] pt-3"><button className={button} aria-pressed={!!p.liked} onClick={()=>update(p.id,x=>({...x,liked:!x.liked,likes:x.likes+(x.liked?-1:1)}))}>{p.liked?'Curtido':'Curtir'} ({p.likes})</button><button className={button} aria-expanded={opened===p.id} onClick={()=>{setOpened(opened===p.id?null:p.id);setComment('')}}>Comentar ({p.comments.length})</button><button className={button} onClick={async()=>setMessage(await share(`${p.name}: ${p.text}`))}>Compartilhar</button><button className={button} aria-pressed={!!p.saved} onClick={()=>update(p.id,x=>({...x,saved:!x.saved}))}>{p.saved?'Salvo':'Salvar'}</button><button className={textButton} onClick={()=>setMessage('Denúncia simulada. Nada foi enviado.')}>Denunciar</button></div>
        {opened===p.id&&<div className="grid gap-3">{p.comments.length?<ul className="grid gap-2">{p.comments.map((c,i)=><li key={i} className="rounded-lg bg-[var(--blue-soft)] p-3">{c}</li>)}</ul>:<p>Ainda não há comentários.</p>}<form className="grid gap-2" onSubmit={e=>{e.preventDefault();if(!comment.trim())return;const found=personalData(comment);if(found){setMessage(`O comentário parece conter ${found}.`);return}update(p.id,x=>({...x,comments:[...x.comments,`Você: ${comment.trim()}`]}));setComment('')}}><label className="grid gap-1 font-bold">Seu comentário<input required maxLength={300} className={field} value={comment} onChange={e=>setComment(e.target.value)}/></label><button className={`${button} justify-self-start`}>Enviar comentário</button></form></div>}
      </article>)}
    </section>
    <aside className={`${box} grid gap-3`}><h2 className={heading}>Fortaleça a rede</h2><p>Indique uma mulher, recomende uma empresa ou converse com sua madrinha.</p><button className={button} onClick={()=>go('Indicações')}>Indique e fortaleça</button><button className={button} onClick={()=>go('Madrinha')}>Minha madrinha</button><p className="text-[var(--muted)]">Pessoas, publicações e contagens são exemplos. Suas alterações ficam apenas nesta sessão.</p></aside>
  </div></div>
}

function media_(p:Post) {
  if (!p.media) return null
  return p.media.video?<video controls aria-label={p.media.alt} src={p.media.url} className="w-full rounded-xl"><track default kind="captions" srcLang="pt-BR" label="Português" src={p.media.captions}/></video>:<img src={p.media.url} alt={p.media.alt} className="max-h-96 w-full rounded-xl object-cover"/>
}
