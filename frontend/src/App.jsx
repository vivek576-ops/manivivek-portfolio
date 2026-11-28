import React, { useState, useEffect } from "react";
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Sparkles, Code2, BrainCircuit, ExternalLink, LockKeyhole, Plus, LogOut } from 'lucide-react';
import api from './api';

const profile = {
  name: 'Manivivek',
  headline: 'Building thoughtful digital experiences and intelligent solutions.',
  intro: 'I am a Computer Science student interested in full-stack development, machine learning, and Generative AI. I enjoy turning ideas into useful, well-crafted applications.',
  email: 'manivivek.12346@gmail.com',
  github: 'https://github.com/vivek576-ops',
  linkedin: 'https://www.linkedin.com/in/mani-vivek-dangeti-23b00b34a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['About','#about'],['Skills','#skills'],['Projects','#projects'],['Certificates','#certificates'],['Contact','#contact']];
  return <header className="header"><a className="brand" href="#home">mv<span>.</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav nav-open' : 'nav'}>{links.map(([label,href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<Link className="nav-admin" to="/admin">Admin <LockKeyhole size={14}/></Link></nav>
  </header>;
}
function ProjectCard({ project }) {
  return <article className="project-card reveal-item">
    <div className="project-top"><span className="eyebrow">{project.category}</span><ArrowUpRight size={19}/></div>
    <h3>{project.title}</h3><p>{project.summary}</p>
    <div className="tags">{(project.technologies || []).map(t => <span key={t}>{t}</span>)}</div>
    <div className="project-links">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16}/> Code</a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live demo</a>}</div>
  </article>;
}
function Home() {
  const [projects,setProjects] = useState([]);
  const [skills,setSkills] = useState([]);
  const [certificates,setCertificates] = useState([]);
  const [resume,setResume] = useState(null);
  const [filter,setFilter] = useState('All');
  useEffect(() => {
    api.get('/portfolio/projects').then(r=>setProjects(r.data)).catch(()=>{});
    api.get('/portfolio/skills').then(r=>setSkills(r.data)).catch(()=>{});
    api.get('/portfolio/certificates').then(r=>setCertificates(r.data)).catch(()=>{});
    api.get('/portfolio/resume').then(r=>setResume(r.data)).catch(()=>{});
  },[]);

useEffect(() => {
  const elements = document.querySelectorAll('.reveal, .reveal-item');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, [projects, skills, certificates, filter]);

  const categories = ['All',...new Set(projects.map(p=>p.category))];
  const visible = filter === 'All' ? projects : projects.filter(p=>p.category===filter);
  const groupedSkills = skills.reduce((a,s)=>{(a[s.category] ||= []).push(s);return a;},{});
  return <><Header/><main>
    <section className="hero section" id="home"><div className="hero-copy"><div className="availability"><span/> OPEN TO LEARNING & OPPORTUNITIES</div><p className="eyebrow">HELLO, I'M {profile.name.toUpperCase()}</p><h1>{profile.headline}</h1><p className="hero-text">{profile.intro}</p><div className="hero-actions"><a className="btn btn-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>{resume?.fileUrl && <a className="btn btn-light" href={resume.fileUrl} target="_blank" rel="noreferrer"><Download size={17}/> Resume</a>}</div><div className="socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/></a><a href={`mailto:${profile.email}`}><Mail/></a></div></div><div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-center"><Code2 size={52}/><span>BUILD · LEARN · CREATE</span></div><div className="floating-chip chip-one"><BrainCircuit/> AI & ML</div><div className="floating-chip chip-two"><Code2/> FULL STACK</div><div className="floating-chip chip-three"><Sparkles/> GEN AI</div></div></section>
    <section className="section about reveal" id="about"><div className="section-label">01 / ABOUT</div><div><h2>Curious by nature.<br/><span>Builder by practice.</span></h2><p>{profile.intro} My goal is to keep learning, build meaningful products, and grow as an engineer.</p><div className="about-facts"><div><strong>CSE</strong><span>Academic background</span></div><div><strong>Web + AI</strong><span>Areas of interest</span></div><div><strong>Always</strong><span>Learning mindset</span></div></div></div></section>
    <section className="section reveal" id="skills"><div className="section-label">02 / TOOLKIT</div><div className="section-main"><div className="section-heading"><h2>Skills & technologies</h2><p>Tools I use and concepts I am exploring.</p></div>{Object.keys(groupedSkills).length ? <div className="skill-groups">{Object.entries(groupedSkills).map(([cat,items])=><div className="skill-group reveal-item" key={cat}><h3>{cat}</h3><div className="tags">{items.map(s=><span key={s._id}>{s.name}</span>)}</div></div>)}</div> : <p className="empty-note">Skills will appear here once added from the admin dashboard.</p>}</div></section>
    <section className="section projects-section reveal" id="projects"><div className="section-label">03 / SELECTED WORK</div><div className="section-main"><div className="section-heading"><h2>Projects that make ideas real.</h2><p>A mix of full-stack applications, machine learning experiments, and GenAI systems.</p></div><div className="filters">{categories.map(c=><button className={filter===c?'filter active':'filter'} key={c} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="project-grid">{visible.map(p=><ProjectCard key={p._id} project={p}/>)}</div>{!projects.length && <p className="empty-note">Your projects will appear here after you add them in the admin dashboard.</p>}</div></section>
    <section className="section reveal" id="certificates"><div className="section-label">04 / CREDENTIALS</div><div className="section-main"><div className="section-heading"><h2>Certificates & learning</h2><p>A record of courses, programs, and milestones.</p></div><div className="certificate-grid">{certificates.map(c=><article className="certificate reveal-item" key={c._id}><span className="certificate-icon">✳</span><div><h3>{c.title}</h3><p>{c.issuer}{c.issuedAt ? ` · ${c.issuedAt}` : ''}</p><a href={c.fileUrl} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14}/></a></div></article>)}</div>{!certificates.length && <p className="empty-note">Certificates you upload will be displayed here.</p>}</div></section>
    <section className="contact section reveal" id="contact"><div><div className="section-label">05 / GET IN TOUCH</div><h2>Have an idea?<br/><span>Let's build something.</span></h2><p>I'm always interested in learning, collaborating, and discussing good ideas.</p><a className="btn btn-dark" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17}/></a></div><div className="contact-card"><Mail/><span>EMAIL</span><a href={`mailto:${profile.email}`}>{profile.email}</a><div className="contact-line"/></div></section>
  </main><footer><a className="brand" href="#home">mv<span>.</span></a><span>Designed & built with curiosity.</span><Link to="/admin">Admin</Link></footer></>;
}
function Admin() {
  const nav = useNavigate();
  const [token,setToken] = useState(localStorage.getItem('portfolio_admin_token'));
  const [email,setEmail] = useState(''); const [password,setPassword] = useState(''); const [error,setError] = useState('');
  const [tab,setTab] = useState('project');
  const [certificates, setCertificates] = useState([]);
  const [loadingCertificates, setLoadingCertificates] = useState(false);
  const [form,setForm] = useState({title:'',category:'Web Development',summary:'',technologies:'',githubUrl:'',liveUrl:'',name:'',issuer:'',issuedAt:'',credentialId:''});
  const [file,setFile] = useState(null); const [notice,setNotice] = useState('');
  const update = (e)=>setForm({...form,[e.target.name]:e.target.value});
  async function loadCertificates() {
  setLoadingCertificates(true);

  try {
    const response = await api.get('/portfolio/certificates');
    setCertificates(response.data);
  } catch (error) {
    setNotice('Could not load certificates.');
  } finally {
    setLoadingCertificates(false);
  }
}

useEffect(() => {
  if (token && tab === 'manage-certificates') {
    loadCertificates();
  }
}, [token, tab]);

async function deleteCertificate(id) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this certificate?'
  );

  if (!confirmed) return;

  try {
    await api.delete(`/portfolio/certificates/${id}`);
    setCertificates(previous =>
      previous.filter(certificate => certificate._id !== id)
    );
    setNotice('Certificate deleted successfully.');
  } catch (error) {
    setNotice(
      error.response?.data?.message || 'Could not delete certificate.'
    );
  }
}
  async function login(e){e.preventDefault();setError('');try{const r=await api.post('/auth/login',{email,password});localStorage.setItem('portfolio_admin_token',r.data.token);setToken(r.data.token);}catch(err){setError(err.response?.data?.message || 'Could not sign in');}}
  async function save(e){e.preventDefault();setNotice('');try{
    if(tab==='project') await api.post('/portfolio/projects',{title:form.title,category:form.category,summary:form.summary,technologies:form.technologies.split(',').map(x=>x.trim()).filter(Boolean),githubUrl:form.githubUrl,liveUrl:form.liveUrl});
    if(tab==='skill') await api.post('/portfolio/skills',{name:form.name,category:form.category,level:'Learning'});
    if(tab==='certificate'||tab==='resume'){const data=new FormData();data.append('file',file);if(tab==='certificate'){data.append('title',form.title);data.append('issuer',form.issuer);data.append('issuedAt',form.issuedAt);data.append('credentialId',form.credentialId);data.append('category',form.category);}await api.post(`/uploads/${tab}`,data,{headers:{'Content-Type':'multipart/form-data'}});}
    setNotice('Saved successfully. Refresh the public portfolio to see the update.');setForm({title:'',category:'Web Development',summary:'',technologies:'',githubUrl:'',liveUrl:'',name:'',issuer:'',issuedAt:'',credentialId:''});setFile(null);
  }catch(err){setNotice(err.response?.data?.message || 'Could not save. Check your fields and server configuration.');}}
  if(!token) return <div className="login-wrap"><form className="login-card" onSubmit={login}><Link to="/" className="back-link">← Back to portfolio</Link><div className="login-mark"><LockKeyhole/></div><p className="eyebrow">PRIVATE AREA</p><h1>Admin sign in</h1><p>Manage your portfolio content securely.</p><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>{error&&<p className="form-error">{error}</p>}<button className="btn btn-dark full">Sign in <ArrowUpRight size={16}/></button></form></div>;
  const tabs = [
  ['project', 'Add project'],
  ['skill', 'Add skill'],
  ['certificate', 'Upload certificate'],
  ['manage-certificates', 'Manage certificates'],
  ['resume', 'Upload resume']
];
  return <div className="admin-wrap"><aside className="admin-side"><Link className="brand" to="/">mv<span>.</span></Link><p className="eyebrow">CONTENT MANAGER</p>{tabs.map(([id,label])=><button key={id} className={tab===id?'side-tab selected':'side-tab'} onClick={()=>setTab(id)}>{label}</button>)}<button className="side-tab logout" onClick={()=>{localStorage.removeItem('portfolio_admin_token');setToken(null);}}><LogOut size={16}/> Sign out</button></aside><main className="admin-main"><Link to="/" className="back-link">← View public portfolio</Link><p className="eyebrow">DASHBOARD / CONTENT</p><h1>Manage your portfolio</h1><p className="admin-sub">Add and update the content visitors see on your website.</p>{tab === 'manage-certificates' ? (
  <section className="admin-form">
    <h2>Manage certificates</h2>

    {notice && <p className="form-notice">{notice}</p>}

    {loadingCertificates ? (
      <p>Loading certificates...</p>
    ) : certificates.length === 0 ? (
      <p>No certificates uploaded yet.</p>
    ) : (
      <div className="certificate-grid">
        {certificates.map(certificate => (
          <article className="certificate" key={certificate._id}>
            <div>
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer}</p>

              <a href={certificate.fileUrl} target="_blank" rel="noreferrer">
                View certificate <ArrowUpRight size={14}/>
              </a>

              <button
                type="button"
                className="btn btn-dark"
                onClick={() => deleteCertificate(certificate._id)}
              >
                Delete certificate
              </button>
            </div>
          </article>
        ))}
      </div>
    )}
  </section>
) : (
  <form className="admin-form" onSubmit={save}><h2>{tabs.find(t=>t[0]===tab)[1]}</h2>
    {(tab==='project'||tab==='certificate')&&<label>{tab==='project'?'Project title':'Certificate title'}<input name="title" value={form.title} onChange={update} required/></label>}
    {tab==='skill'&&<label>Skill name<input name="name" value={form.name} onChange={update} required/></label>}
    {(tab==='project'||tab==='skill'||tab==='certificate')&&<label>Category<select name="category" value={form.category} onChange={update}>{['Web Development','Machine Learning','Deep Learning','NLP','Generative AI','Programming','Tools','Other'].map(x=><option key={x}>{x}</option>)}</select></label>}
    {tab==='project'&&<><label>Short description<textarea name="summary" value={form.summary} onChange={update} required/></label><label>Technologies (comma separated)<input name="technologies" value={form.technologies} onChange={update} placeholder="React, Node.js, MongoDB"/></label><label>GitHub URL<input name="githubUrl" value={form.githubUrl} onChange={update}/></label><label>Live demo URL<input name="liveUrl" value={form.liveUrl} onChange={update}/></label></>}
    {tab==='certificate'&&<><label>Issuing organization<input name="issuer" value={form.issuer} onChange={update} required/></label><label>Issue date<input name="issuedAt" value={form.issuedAt} onChange={update} placeholder="Nov 2026"/></label><label>Credential ID (optional)<input name="credentialId" value={form.credentialId} onChange={update}/></label></>}
    {(tab==='certificate'||tab==='resume')&&<label>Choose file (PDF or image, max 10MB)<input type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" onChange={e=>setFile(e.target.files[0])} required/></label>}
    {notice&&<p className="form-notice">{notice}</p>}<button className="btn btn-dark full" disabled={(tab==='certificate'||tab==='resume')&&!file}><Plus size={17}/> Save changes</button></form>)}</main></div>;
}
export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/admin" element={<Admin/>}/></Routes>;}
