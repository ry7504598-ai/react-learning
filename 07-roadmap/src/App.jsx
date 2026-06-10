import { useState, useEffect, useRef, useCallback } from "react";

// ── AI Question Generator ──────────────────────────────────────────────────
async function generateQuestions(topicName) {
  const prompt = `You are an expert Full Stack Developer interviewer and educator.

Generate exactly 15 interview/practice questions for the topic: "${topicName}"

Rules:
- 5 EASY questions (beginner level, conceptual, definitions)
- 5 MEDIUM questions (intermediate, practical, scenario-based)  
- 5 HARD questions (advanced, system design, implementation-level)
- Questions must be specific to "${topicName}"
- No duplicate questions
- Mix of conceptual + coding + scenario-based

Respond ONLY with this exact JSON (no markdown, no extra text):
{"easy":["q1","q2","q3","q4","q5"],"mid":["q1","q2","q3","q4","q5"],"hard":["q1","q2","q3","q4","q5"]}`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await response.json();
  const text = data.content?.map(i => i.text || "").join("") || "";
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

const SCHEDULE = [
  { id: "backend",   label: "Backend",         duration: 120, color: "#06FFA5", icon: "⚙", start: "09:00" },
  { id: "frontend",  label: "Frontend",         duration: 120, color: "#FFD23F", icon: "◈", start: "11:00" },
  { id: "questions", label: "Question Solving", duration: 180, color: "#FF6B35", icon: "❓", start: "13:00" },
  { id: "os",        label: "Operating System", duration: 30,  color: "#8B5CF6", icon: "⬟", start: "16:00" },
  { id: "sysdesign", label: "System Design",    duration: 60,  color: "#38BDF8", icon: "⬢", start: "16:30" },
];
const TOTAL_DAILY = SCHEDULE.reduce((s, x) => s + x.duration, 0);

// All available topics for question generation
const ALL_TOPICS = [
  "HTML5 Semantics","CSS3 & Layouts","JavaScript ES6+","Git & GitHub","Terminal Basics",
  "React","Vue / Angular","State Management","TypeScript","CSS Frameworks","Testing","Build Tools",
  "Node.js","Python Backend","REST APIs","GraphQL","Authentication","WebSockets",
  "SQL (PostgreSQL)","NoSQL (MongoDB)","Redis","ORMs","Database Design",
  "Docker","CI/CD","AWS","Kubernetes","Monitoring & Logging","Linux & Networking",
  "System Design","Microservices","Security","Performance","AI/ML Integration","Data Structures & Algorithms"
];

const roadmapData = [
  { phase:"01",title:"Foundations",color:"#FF6B35",icon:"⬡",items:[
    {name:"HTML5 Semantics",desc:"Structure, forms, accessibility",topics:["HTML Tags & Elements","Forms & Validation","Semantic HTML","Accessibility (a11y)","Meta Tags & SEO basics"],video:{title:"HTML Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=kUMe1FH4CHE"}},
    {name:"CSS3 & Layouts",desc:"Flexbox, Grid, animations",topics:["Box Model","Flexbox","CSS Grid","Responsive Design","Animations & Transitions","CSS Variables"],video:{title:"CSS Full Course - Dave Gray",url:"https://www.youtube.com/watch?v=n4R2E7O-Ngo"}},
    {name:"JavaScript ES6+",desc:"DOM, async/await, modules",topics:["Variables & Data Types","Functions & Arrow Functions","DOM Manipulation","Promises & Async/Await","ES6 Modules","Fetch API","Closures & Scope"],video:{title:"JavaScript Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=jS4aFq5-91M"}},
    {name:"Git & GitHub",desc:"Version control, branching",topics:["Git Init & Commits","Branching & Merging","Push/Pull/Clone","Pull Requests","Git Rebase & Stash","GitHub Actions basics"],video:{title:"Git & GitHub Crash Course - Traversy Media",url:"https://www.youtube.com/watch?v=SWYqp7iY_Tc"}},
    {name:"Terminal Basics",desc:"CLI navigation, scripts",topics:["File Navigation (cd, ls, pwd)","File Operations (cp, mv, rm)","Permissions (chmod)","Shell Scripting basics","Environment Variables","Package Managers (npm, pip)"],video:{title:"Linux Command Line - freeCodeCamp",url:"https://www.youtube.com/watch?v=iwolPf6kN-k"}},
  ]},
  { phase:"02",title:"Frontend",color:"#FFD23F",icon:"◈",items:[
    {name:"React",desc:"Component-based UI library",topics:["JSX & Components","Props & State","useEffect & Hooks","Context API","React Router","Custom Hooks","React Query"],video:{title:"React Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=bMknfKXIFA8"}},
    {name:"Vue / Angular",desc:"Alternative frameworks",topics:["Vue 3 Composition API","Vue Router","Pinia State","Angular Components","Angular Services","NgRx"],video:{title:"Vue 3 Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=VeNfHj6MhgA"}},
    {name:"State Management",desc:"Redux, Zustand, Pinia",topics:["Redux Toolkit","Zustand","Recoil","Jotai","Pinia (Vue)","Context vs External State"],video:{title:"Redux Toolkit Tutorial - Dave Gray",url:"https://www.youtube.com/watch?v=NqzdVN2tyvQ"}},
    {name:"TypeScript",desc:"Static typing, interfaces",topics:["Types & Interfaces","Generics","Enums","Type Narrowing","Utility Types","TypeScript with React","tsconfig.json"],video:{title:"TypeScript Full Course - Hitesh Choudhary",url:"https://www.youtube.com/watch?v=30LWjhZzg50"}},
    {name:"CSS Frameworks",desc:"Tailwind, Bootstrap, Sass",topics:["Tailwind CSS Utility Classes","Tailwind Config & Themes","Bootstrap Grid","Sass Variables & Mixins","CSS-in-JS (styled-components)","shadcn/ui Components"],video:{title:"Tailwind CSS Full Course - Dave Gray",url:"https://www.youtube.com/watch?v=lCxcTsOHrjo"}},
    {name:"Testing",desc:"Jest, Vitest, Testing Library",topics:["Unit Testing with Jest","React Testing Library","Vitest Setup","Mocking APIs","E2E with Playwright","Test Coverage"],video:{title:"JavaScript Testing - freeCodeCamp",url:"https://www.youtube.com/watch?v=IPiUDhwnZxA"}},
    {name:"Build Tools",desc:"Vite, Webpack, performance",topics:["Vite Setup & Config","Webpack Basics","Code Splitting","Lazy Loading","Bundle Optimization","ESLint & Prettier"],video:{title:"Vite Crash Course - Traversy Media",url:"https://www.youtube.com/watch?v=89NJdbYTgJ8"}},
  ]},
  { phase:"03",title:"Backend",color:"#06FFA5",icon:"◎",items:[
    {name:"Node.js",desc:"Server-side JavaScript runtime",topics:["Event Loop & Non-blocking I/O","fs & path Modules","HTTP Module","Streams & Buffers","Express.js Setup","Middleware Pattern","Error Handling"],video:{title:"Node.js Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=Oe421EPjeBE"}},
    {name:"Python Backend",desc:"FastAPI, Django, Flask",topics:["FastAPI Basics","Pydantic Models","Django ORM","Flask Routing","ASGI vs WSGI","Python Decorators","Virtual Environments"],video:{title:"FastAPI Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=0sOvCWFmrtA"}},
    {name:"REST APIs",desc:"Design, versioning, best practices",topics:["REST Principles","HTTP Methods (GET/POST/PUT/DELETE)","Status Codes","API Versioning","Request Validation","Rate Limiting","API Documentation (Swagger)"],video:{title:"REST API Crash Course - Traversy Media",url:"https://www.youtube.com/watch?v=-MTSQjw5DrM"}},
    {name:"GraphQL",desc:"Queries, mutations, subscriptions",topics:["Schema Definition Language","Resolvers","Queries & Mutations","Subscriptions","Apollo Server","DataLoader (N+1 fix)","GraphQL with React"],video:{title:"GraphQL Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=ed8SzALpx1Q"}},
    {name:"Authentication",desc:"JWT, OAuth2, sessions",topics:["Session-based Auth","JWT (Access & Refresh tokens)","OAuth2 & OpenID Connect","Passport.js","Google/GitHub SSO","bcrypt Password Hashing","2FA Implementation"],video:{title:"JWT Authentication - Dave Gray",url:"https://www.youtube.com/watch?v=favjC6EKFgw"}},
    {name:"WebSockets",desc:"Real-time communication",topics:["WebSocket Protocol","Socket.io Basics","Rooms & Namespaces","Real-time Chat App","Server-Sent Events","Long Polling vs WebSocket"],video:{title:"Socket.io Crash Course - Traversy Media",url:"https://www.youtube.com/watch?v=ZKEqqIO7n-k"}},
  ]},
  { phase:"04",title:"Databases",color:"#8B5CF6",icon:"⬟",items:[
    {name:"SQL (PostgreSQL)",desc:"Joins, indexes, transactions",topics:["SELECT, INSERT, UPDATE, DELETE","JOINs (INNER, LEFT, RIGHT)","Indexes & Query Optimization","Transactions & ACID","Stored Procedures","Views & Triggers","Window Functions"],video:{title:"PostgreSQL Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=qw--VYLpxG4"}},
    {name:"NoSQL (MongoDB)",desc:"Documents, aggregation",topics:["CRUD Operations","Schema Design","Aggregation Pipeline","Indexes in MongoDB","Mongoose ODM","Atlas Search","Replica Sets basics"],video:{title:"MongoDB Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=c2M-rlkkT5o"}},
    {name:"Redis",desc:"Caching, pub/sub, queues",topics:["Key-Value Operations","Data Structures (Lists, Sets, Hashes)","TTL & Expiry","Caching Strategies","Pub/Sub Messaging","Redis Queues (BullMQ)","Session Storage"],video:{title:"Redis Crash Course - Traversy Media",url:"https://www.youtube.com/watch?v=jgpVdJB2sKQ"}},
    {name:"ORMs",desc:"Prisma, SQLAlchemy, GORM",topics:["Prisma Schema & Migrations","Prisma Client Queries","SQLAlchemy Models","GORM (Go)","N+1 Problem","Raw Queries in ORMs","Database Seeding"],video:{title:"Prisma Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=RebA5J-rlwg"}},
    {name:"Database Design",desc:"Normalization, schemas",topics:["ER Diagrams","1NF, 2NF, 3NF Normalization","Denormalization","One-to-Many / Many-to-Many","Foreign Keys & Constraints","Sharding & Partitioning","Data Modeling Patterns"],video:{title:"Database Design Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=ztHopE5Wnpc"}},
  ]},
  { phase:"05",title:"DevOps & Cloud",color:"#38BDF8",icon:"⬢",items:[
    {name:"Docker",desc:"Containers, images, compose",topics:["Dockerfile Syntax","Images & Containers","Docker Volumes","Docker Networks","Docker Compose","Multi-stage Builds","Container Registry (DockerHub)"],video:{title:"Docker Full Course - TechWorld with Nana",url:"https://www.youtube.com/watch?v=3c-iBn73dDE"}},
    {name:"CI/CD",desc:"GitHub Actions, Jenkins",topics:["GitHub Actions Workflows","YAML Syntax","Build & Test Pipelines","Docker in CI","Deploy to Cloud","Secrets Management","Jenkins Basics"],video:{title:"GitHub Actions Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=R8_veQiYBjI"}},
    {name:"AWS",desc:"Core cloud services",topics:["EC2 (Virtual Machines)","S3 (Storage)","RDS (Managed DB)","Lambda (Serverless)","API Gateway","IAM (Permissions)","CloudFront (CDN)"],video:{title:"AWS Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=NhDYbskXRgc"}},
    {name:"Kubernetes",desc:"Orchestration, scaling",topics:["Pods & Deployments","Services & Ingress","ConfigMaps & Secrets","Horizontal Pod Autoscaling","Helm Charts","Namespaces","kubectl Commands"],video:{title:"Kubernetes Full Course - TechWorld with Nana",url:"https://www.youtube.com/watch?v=X48VuDVv0do"}},
    {name:"Monitoring & Logging",desc:"Logs, metrics, alerts",topics:["Prometheus Metrics","Grafana Dashboards","ELK Stack","Distributed Tracing","Alerting Rules","Uptime Monitoring","Error Tracking (Sentry)"],video:{title:"Prometheus & Grafana - TechWorld with Nana",url:"https://www.youtube.com/watch?v=QoDqxm7ybLc"}},
    {name:"Linux & Networking",desc:"Server admin, protocols",topics:["SSH & SCP","Nginx Config","DNS & Load Balancing","TCP/IP Basics","Firewall (ufw/iptables)","Cron Jobs","Process Management (systemd)"],video:{title:"Linux for Beginners - freeCodeCamp",url:"https://www.youtube.com/watch?v=sWbUDq4S6Y8"}},
  ]},
  { phase:"06",title:"Advanced",color:"#F472B6",icon:"◉",items:[
    {name:"System Design",desc:"Scalability, architecture patterns",topics:["Load Balancers","Horizontal vs Vertical Scaling","CAP Theorem","Consistent Hashing","Message Queues (Kafka, RabbitMQ)","CDN Design","Rate Limiting Algorithms"],video:{title:"System Design Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=F2FmTdLtb_4"}},
    {name:"Microservices",desc:"Service mesh, event-driven",topics:["Monolith vs Microservices","Service Discovery","API Gateway Pattern","Event-driven Architecture","Kafka / RabbitMQ","Saga Pattern","Circuit Breaker"],video:{title:"Microservices Architecture - freeCodeCamp",url:"https://www.youtube.com/watch?v=lTAcCNbJ7KE"}},
    {name:"Security",desc:"OWASP, encryption, auditing",topics:["OWASP Top 10","SQL Injection Prevention","XSS & CSRF Protection","HTTPS & TLS","Encryption (AES, RSA)","Security Headers","Penetration Testing basics"],video:{title:"Web Security - freeCodeCamp",url:"https://www.youtube.com/watch?v=F5KJVuii0Yw"}},
    {name:"Performance",desc:"Profiling, caching, CDN",topics:["Web Vitals (LCP, FID, CLS)","Code Splitting & Lazy Loading","Image Optimization","Database Query Optimization","CDN Setup","Server-Side Rendering (SSR)","Edge Computing"],video:{title:"Web Performance - Google Chrome Developers",url:"https://www.youtube.com/watch?v=AQqFZ5t8uNc"}},
    {name:"AI/ML Integration",desc:"APIs, embeddings, RAG",topics:["OpenAI API Integration","LangChain Basics","Vector Databases (Pinecone, Weaviate)","RAG (Retrieval Augmented Generation)","Embeddings","AI Streaming Responses","Fine-tuning basics"],video:{title:"LangChain Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=lG7Uxts9SXs"}},
    {name:"Data Structures & Algorithms",desc:"Interview prep, problem solving",topics:["Arrays, Strings, Hashmaps","Trees & Graphs","Dynamic Programming","Binary Search","Sorting Algorithms","Big O Notation","LeetCode Patterns"],video:{title:"DSA Full Course - freeCodeCamp",url:"https://www.youtube.com/watch?v=8hly31xKli0"}},
  ]},
];

const TOTAL_TOPICS = roadmapData.reduce((s,p)=>s+p.items.length,0);
const MILESTONES=[{pct:100,msg:"🏆 Full Stack Master!",color:"#FFD700"},{pct:80,msg:"🔥 Almost There!",color:"#F472B6"},{pct:60,msg:"⚡ Great Progress!",color:"#06FFA5"},{pct:40,msg:"🚀 Keep Going!",color:"#38BDF8"},{pct:20,msg:"💪 Good Start!",color:"#FFD23F"},{pct:0,msg:"🌱 Journey Begins",color:"#FF6B35"}];
function getMilestone(pct){return MILESTONES.find(m=>pct>=m.pct)||MILESTONES[MILESTONES.length-1];}
function pad(n){return String(n).padStart(2,"0");}
function fmtTime(d){return`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;}
function fmtDate(d){const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return`${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;}
function getCurrentSlot(now){const mins=now.getHours()*60+now.getMinutes();for(const slot of SCHEDULE){const[h,m]=slot.start.split(":").map(Number);const start=h*60+m;const end=start+slot.duration;if(mins>=start&&mins<end)return{slot,progress:Math.round(((mins-start)/slot.duration)*100)};}return null;}
function requestNotifPermission(){if("Notification"in window&&Notification.permission==="default")Notification.requestPermission();}
function sendNotif(title,body){if("Notification"in window&&Notification.permission==="granted")new Notification(title,{body});}

export default function App(){
  const[page,setPage]=useState("roadmap");
  const[now,setNow]=useState(new Date());
  const[completed,setCompleted]=useState({});
  const[flash,setFlash]=useState(null);
  const[active,setActive]=useState(null);
  const[hoveredItem,setHoveredItem]=useState(null);
  const[expandedTopic,setExpandedTopic]=useState(null);
  const[schedDone,setSchedDone]=useState({});
  const[selTopic,setSelTopic]=useState(null);
  const[qDone,setQDone]=useState({});
  const[notifGranted,setNotifGranted]=useState(false);
  const prevSlotRef=useRef(null);
  // AI Questions state
  const[aiQuestions,setAiQuestions]=useState({}); // cache: { topicName: {easy,mid,hard} }
  const[loadingQ,setLoadingQ]=useState(false);
  const[qError,setQError]=useState(null);
  const[qFilter,setQFilter]=useState("all"); // "all"|"easy"|"mid"|"hard"
  const[searchQ,setSearchQ]=useState("");

  const loadQuestions=useCallback(async(topic)=>{
    if(aiQuestions[topic])return; // already cached
    setLoadingQ(true);setQError(null);
    try{
      const qs=await generateQuestions(topic);
      setAiQuestions(prev=>({...prev,[topic]:qs}));
    }catch(e){
      setQError("Questions load nahi ho sake. Dobara try karo.");
    }finally{setLoadingQ(false);}
  },[aiQuestions]);

  useEffect(()=>{if(selTopic)loadQuestions(selTopic);},[selTopic]);

  useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t);},[]);
  useEffect(()=>{requestNotifPermission();setNotifGranted("Notification"in window&&Notification.permission==="granted");},[]);
  useEffect(()=>{
    const cur=getCurrentSlot(now);
    const curId=cur?.slot?.id||null;
    if(curId&&curId!==prevSlotRef.current){
      if(prevSlotRef.current)sendNotif("⏰ Subject Change!",`Ab time hai: ${cur.slot.label} (${cur.slot.duration} min)`);
      prevSlotRef.current=curId;
    }
  },[now]);

  const completedCount=Object.values(completed).filter(Boolean).length;
  const overallPct=Math.round((completedCount/TOTAL_TOPICS)*100);
  const milestone=getMilestone(overallPct);
  const currentSlot=getCurrentSlot(now);
  const getPhaseProgress=(pi)=>{const items=roadmapData[pi].items;const done=items.filter((_,j)=>completed[`${pi}-${j}`]).length;return{done,total:items.length,pct:Math.round((done/items.length)*100)};};
  const toggleComplete=(e,key)=>{e.stopPropagation();const next=!completed[key];setCompleted(p=>({...p,[key]:next}));if(next){setFlash(key);setTimeout(()=>setFlash(null),900);}};
  const completedTopics=[];roadmapData.forEach((phase,pi)=>{phase.items.forEach((item,j)=>{if(completed[`${pi}-${j}`])completedTopics.push(item.name);});});
  const curQs=selTopic?aiQuestions[selTopic]:null;
  const allQsFlat=curQs?[...curQs.easy,...curQs.mid,...curQs.hard]:[];
  const totalQs=allQsFlat.length;
  const doneQsCount=selTopic?Object.keys(qDone).filter(k=>k.startsWith(selTopic+"::")&&qDone[k]).length:0;

  const NAV=[{id:"roadmap",label:"Roadmap",icon:"◈"},{id:"schedule",label:"Schedule",icon:"⏱"},{id:"questions",label:"Questions",icon:"❓"}];
  const nb={position:"sticky",top:0,zIndex:100,background:"#0A0A12",borderBottom:"1px solid #1A1A28",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"};

  return(
    <div style={{minHeight:"100vh",background:"#0A0A0F",fontFamily:"'Courier New',monospace",color:"#E8E8E8"}}>
      <div style={{position:"fixed",inset:0,zIndex:0,backgroundImage:`linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)`,backgroundSize:"48px 48px",pointerEvents:"none"}}/>
      <div style={{position:"fixed",top:"10%",left:"5%",width:300,height:300,borderRadius:"50%",background:"rgba(255,107,53,0.05)",filter:"blur(80px)",pointerEvents:"none"}}/>
      <div style={{position:"fixed",bottom:"10%",right:"5%",width:400,height:400,borderRadius:"50%",background:"rgba(139,92,246,0.06)",filter:"blur(100px)",pointerEvents:"none"}}/>

      {/* NAV */}
      <nav style={nb}>
        <div style={{display:"flex",alignItems:"center",gap:8,padding:"13px 0"}}>
          <span style={{fontSize:16,color:"#FF6B35"}}>⬡</span>
          <span style={{fontSize:12,fontWeight:700,letterSpacing:"0.12em",color:"#E8E8E8"}}>DEVPATH</span>
          <span style={{fontSize:9,color:"#333",letterSpacing:"0.2em"}}>2025</span>
        </div>
        <div style={{display:"flex",gap:3}}>
          {NAV.map(n=>(
            <button key={n.id} onClick={()=>setPage(n.id)} style={{padding:"7px 16px",borderRadius:3,border:`1px solid ${page===n.id?"#FF6B3544":"transparent"}`,background:page===n.id?"#FF6B3512":"transparent",color:page===n.id?"#FF6B35":"#555",cursor:"pointer",fontSize:11,letterSpacing:"0.12em",fontFamily:"'Courier New',monospace",fontWeight:page===n.id?700:400,transition:"all 0.2s"}}>
              {n.icon} {n.label}
            </button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",flexWrap:"wrap"}}>
          {currentSlot&&(
            <div style={{display:"flex",alignItems:"center",gap:7,background:currentSlot.slot.color+"14",border:`1px solid ${currentSlot.slot.color}30`,borderRadius:99,padding:"4px 11px"}}>
              <div style={{width:5,height:5,borderRadius:"50%",background:currentSlot.slot.color,boxShadow:`0 0 5px ${currentSlot.slot.color}`}}/>
              <span style={{fontSize:10,color:currentSlot.slot.color,fontWeight:700}}>{currentSlot.slot.label}</span>
              <span style={{fontSize:9,color:"#444"}}>{currentSlot.progress}%</span>
            </div>
          )}
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:44,height:3,background:"#1A1A25",borderRadius:99,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${overallPct}%`,background:milestone.color,borderRadius:99,transition:"width 0.5s"}}/>
            </div>
            <span style={{fontSize:10,color:milestone.color,fontWeight:700}}>{overallPct}%</span>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:14,fontWeight:700,color:"#E8E8E8",letterSpacing:"0.04em",lineHeight:1}}>{fmtTime(now)}</div>
            <div style={{fontSize:9,color:"#444",letterSpacing:"0.08em",marginTop:2}}>{fmtDate(now)}</div>
          </div>
          <button onClick={()=>{requestNotifPermission();setTimeout(()=>setNotifGranted("Notification"in window&&Notification.permission==="granted"),500);}} title={notifGranted?"Notifications ON":"Enable Notifications"} style={{background:notifGranted?"#06FFA514":"transparent",border:`1px solid ${notifGranted?"#06FFA530":"#1E1E2A"}`,borderRadius:4,padding:"4px 7px",cursor:"pointer",fontSize:12,transition:"all 0.2s"}}>
            {notifGranted?"🔔":"🔕"}
          </button>
        </div>
      </nav>

      <div style={{position:"relative",zIndex:1}}>

        {/* ═══ ROADMAP ═══ */}
        {page==="roadmap"&&(
          <div style={{maxWidth:1100,margin:"0 auto",padding:"28px 20px"}}>
            <div style={{marginBottom:36,borderLeft:"3px solid #FF6B35",paddingLeft:20}}>
              <div style={{fontSize:10,letterSpacing:"0.3em",color:"#FF6B35",marginBottom:6}}>CURRICULUM · 2025</div>
              <h1 style={{fontSize:"clamp(26px,5vw,52px)",fontWeight:900,letterSpacing:"-0.02em",lineHeight:1,margin:0,fontFamily:"Georgia,serif"}}>Full Stack<br/><span style={{color:"#FF6B35"}}>Developer</span> Roadmap</h1>
              <p style={{marginTop:12,color:"#555",fontSize:12}}>Phase open karo → topic dekho → ✓ mark karo → progress track karo</p>
            </div>

            {/* Progress */}
            <div style={{marginBottom:36,background:"#0D0D15",border:"1px solid #1E1E2A",borderRadius:8,padding:"22px",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",inset:0,background:`linear-gradient(90deg,${milestone.color}08 0%,transparent ${Math.min(overallPct+10,100)}%)`,pointerEvents:"none",borderRadius:8,transition:"background 0.6s"}}/>
              <div style={{position:"relative",zIndex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:14,marginBottom:18}}>
                  <div>
                    <div style={{fontSize:9,color:"#444",letterSpacing:"0.25em",marginBottom:3}}>OVERALL PROGRESS</div>
                    <div style={{display:"flex",alignItems:"baseline",gap:3}}>
                      <span style={{fontSize:"clamp(40px,8vw,68px)",fontWeight:900,color:milestone.color,lineHeight:1,fontFamily:"Georgia,serif",transition:"color 0.5s"}}>{overallPct}</span>
                      <span style={{fontSize:18,color:"#555",fontWeight:700}}>%</span>
                    </div>
                    <div style={{fontSize:12,color:milestone.color,marginTop:3,transition:"color 0.5s"}}>{milestone.msg}</div>
                  </div>
                  <div style={{display:"flex",border:"1px solid #1E1E2A",borderRadius:6,overflow:"hidden"}}>
                    {[{l:"DONE",v:completedCount,c:"#06FFA5"},{l:"LEFT",v:TOTAL_TOPICS-completedCount,c:"#FF6B35"},{l:"TOTAL",v:TOTAL_TOPICS,c:"#E8E8E8"}].map((s,i)=>(
                      <div key={i} style={{padding:"10px 16px",textAlign:"center",borderRight:i<2?"1px solid #1E1E2A":"none"}}>
                        <div style={{fontSize:22,fontWeight:900,color:s.c,fontFamily:"Georgia,serif",lineHeight:1}}>{s.v}</div>
                        <div style={{fontSize:8,color:"#444",letterSpacing:"0.2em",marginTop:3}}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{height:7,background:"#111118",borderRadius:99,overflow:"hidden",marginBottom:14,border:"1px solid #1A1A22"}}>
                  <div style={{height:"100%",width:`${overallPct}%`,background:`linear-gradient(90deg,#FF6B35,${milestone.color})`,borderRadius:99,transition:"width 0.7s cubic-bezier(0.4,0,0.2,1)",boxShadow:`0 0 12px ${milestone.color}44`}}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                  {[0,20,40,60,80,100].map(m=>(
                    <div key={m} style={{textAlign:"center"}}>
                      <div style={{width:1,height:4,background:overallPct>=m?milestone.color:"#1E1E2A",margin:"0 auto 3px",transition:"background 0.4s"}}/>
                      <span style={{fontSize:8,color:overallPct>=m?milestone.color:"#2A2A3A",transition:"color 0.4s"}}>{m}%</span>
                    </div>
                  ))}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:10}}>
                  {roadmapData.map((phase,i)=>{const{done,total,pct}=getPhaseProgress(i);return(
                    <div key={i} onClick={()=>setActive(active===i?null:i)} style={{cursor:"pointer"}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                        <span style={{fontSize:9,color:pct===100?phase.color:"#555",fontWeight:pct===100?700:400}}>{pct===100?"✓ ":""}{phase.title}</span>
                        <span style={{fontSize:9,color:pct>0?phase.color:"#333",fontWeight:700}}>{done}/{total}</span>
                      </div>
                      <div style={{height:3,background:"#111118",borderRadius:99,overflow:"hidden"}}>
                        <div style={{height:"100%",width:`${pct}%`,background:phase.color,borderRadius:99,transition:"width 0.5s",boxShadow:pct>0?`0 0 5px ${phase.color}66`:"none"}}/>
                      </div>
                    </div>
                  );})}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div style={{display:"flex",flexDirection:"column",borderLeft:"1px solid #1E1E2A",marginLeft:22}}>
              {roadmapData.map((phase,i)=>{
                const isOpen=active===i;const{done,total,pct}=getPhaseProgress(i);
                return(
                  <div key={i} style={{position:"relative",paddingLeft:34,paddingBottom:8}}>
                    <div onClick={()=>setActive(isOpen?null:i)} style={{position:"absolute",left:-9,top:21,width:17,height:17,borderRadius:"50%",background:pct===100?phase.color:isOpen?phase.color:"#1E1E2A",border:`2px solid ${phase.color}`,cursor:"pointer",transition:"all 0.2s",boxShadow:isOpen||pct===100?`0 0 12px ${phase.color}88`:"none",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:"#0A0A0F",fontWeight:900}}>
                      {pct===100?"✓":""}
                    </div>
                    <div onClick={()=>setActive(isOpen?null:i)} style={{background:isOpen?"#13131C":"#0D0D15",border:`1px solid ${isOpen?phase.color+"44":"#1E1E2A"}`,borderRadius:4,padding:"16px 18px",cursor:"pointer",marginBottom:10,transition:"all 0.25s",boxShadow:isOpen?`0 0 20px ${phase.color}0C`:"none"}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:7}}>
                        <div style={{display:"flex",alignItems:"center",gap:9,flexWrap:"wrap"}}>
                          <span style={{fontSize:10,color:phase.color,letterSpacing:"0.18em",fontWeight:700}}>PHASE {phase.phase}</span>
                          <span style={{fontSize:9,color:"#2A2A3A"}}>———</span>
                          <span style={{fontSize:18}}>{phase.icon}</span>
                          <span style={{fontSize:"clamp(14px,2.5vw,19px)",fontWeight:700,fontFamily:"Georgia,serif",color:isOpen?phase.color:"#E8E8E8",transition:"color 0.2s"}}>{phase.title}</span>
                          <div style={{display:"flex",alignItems:"center",gap:5,background:phase.color+"10",border:`1px solid ${phase.color}25`,borderRadius:99,padding:"3px 9px"}}>
                            <div style={{width:28,height:2,background:"#111118",borderRadius:99,overflow:"hidden"}}>
                              <div style={{height:"100%",width:`${pct}%`,background:phase.color,borderRadius:99,transition:"width 0.4s"}}/>
                            </div>
                            <span style={{fontSize:9,color:phase.color,fontWeight:700}}>{done}/{total}</span>
                          </div>
                        </div>
                        <span style={{fontSize:15,color:phase.color,transform:isOpen?"rotate(45deg)":"none",transition:"transform 0.25s"}}>+</span>
                      </div>
                      {isOpen&&(
                        <div onClick={e=>e.stopPropagation()} style={{marginTop:14,display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:8}}>
                          {phase.items.map((item,j)=>{
                            const key=`${i}-${j}`;const isExp=expandedTopic===key;const isDone=!!completed[key];const isFlash=flash===key;
                            return(
                              <div key={j} onMouseEnter={()=>setHoveredItem(key)} onMouseLeave={()=>setHoveredItem(null)} onClick={()=>setExpandedTopic(isExp?null:key)}
                                style={{padding:"11px 13px",background:isDone?phase.color+"11":isExp?phase.color+"16":hoveredItem===key?phase.color+"0A":"#0A0A0F",border:`1px solid ${isDone?phase.color+"50":isExp?phase.color+"70":hoveredItem===key?phase.color+"30":"#1E1E2A"}`,borderRadius:3,cursor:"pointer",transition:"all 0.15s",transform:isFlash?"scale(1.03)":"scale(1)",boxShadow:isFlash?`0 0 16px ${phase.color}30`:"none"}}>
                                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                                  <div style={{flex:1}}>
                                    <div style={{fontSize:12,fontWeight:700,marginBottom:2,color:isDone?phase.color:isExp||hoveredItem===key?phase.color:"#E8E8E8",textDecoration:isDone?"line-through":"none",opacity:isDone?0.7:1,transition:"color 0.15s"}}>{item.name}</div>
                                    <div style={{fontSize:10,color:"#3A3A4A"}}>{item.desc}</div>
                                  </div>
                                  <div style={{display:"flex",alignItems:"center",gap:5,marginLeft:5,flexShrink:0}}>
                                    <button onClick={e=>toggleComplete(e,key)} style={{width:19,height:19,borderRadius:"50%",border:`2px solid ${isDone?phase.color:"#2A2A3A"}`,background:isDone?phase.color:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:isDone?"#0A0A0F":"#333",fontWeight:900,transition:"all 0.2s",boxShadow:isDone?`0 0 6px ${phase.color}77`:"none"}}
                                      onMouseEnter={e=>{if(!isDone){e.currentTarget.style.borderColor=phase.color;e.currentTarget.style.color=phase.color;}}}
                                      onMouseLeave={e=>{if(!isDone){e.currentTarget.style.borderColor="#2A2A3A";e.currentTarget.style.color="#333";}}}>✓</button>
                                    <span style={{fontSize:11,color:phase.color,transform:isExp?"rotate(45deg)":"none",transition:"transform 0.2s"}}>+</span>
                                  </div>
                                </div>
                                {isExp&&(
                                  <div style={{marginTop:10}}>
                                    <div style={{fontSize:9,color:phase.color,letterSpacing:"0.15em",marginBottom:5,fontWeight:700}}>KEY TOPICS</div>
                                    <ul style={{margin:0,padding:0,listStyle:"none"}}>
                                      {item.topics.map((t,k)=>(
                                        <li key={k} style={{fontSize:10,color:"#777",padding:"2px 0",borderBottom:k<item.topics.length-1?"1px solid #131320":"none",display:"flex",alignItems:"center",gap:5}}>
                                          <span style={{color:phase.color,fontSize:8}}>▶</span>{t}
                                        </li>
                                      ))}
                                    </ul>
                                    <a href={item.video.url} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()}
                                      style={{display:"flex",alignItems:"center",gap:6,marginTop:9,padding:"6px 9px",background:"#FF000011",border:"1px solid #FF000028",borderRadius:3,textDecoration:"none",transition:"all 0.15s"}}
                                      onMouseEnter={e=>{e.currentTarget.style.background="#FF000020";}} onMouseLeave={e=>{e.currentTarget.style.background="#FF000011";}}>
                                      <svg width="13" height="13" viewBox="0 0 24 24" fill="#FF0000"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 3.993L9 16z"/></svg>
                                      <div>
                                        <div style={{fontSize:9,color:"#FF4444",letterSpacing:"0.1em",fontWeight:700}}>FREE YOUTUBE</div>
                                        <div style={{fontSize:10,color:"#999"}}>{item.video.title}</div>
                                      </div>
                                    </a>
                                    {ALL_TOPICS.includes(item.name)&&(
                                      <button onClick={e=>{e.stopPropagation();setSelTopic(item.name);setPage("questions");}}
                                        style={{display:"flex",alignItems:"center",justifyContent:"center",gap:5,marginTop:5,width:"100%",padding:"6px 9px",background:phase.color+"12",border:`1px solid ${phase.color}33`,borderRadius:3,cursor:"pointer",color:phase.color,fontSize:10,fontFamily:"'Courier New',monospace",fontWeight:700,transition:"all 0.2s"}}>
                                        ❓ PRACTICE QUESTIONS
                                      </button>
                                    )}
                                    <button onClick={e=>toggleComplete(e,key)} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:5,marginTop:5,width:"100%",padding:"6px 9px",background:isDone?phase.color+"18":"transparent",border:`1px solid ${isDone?phase.color+"44":"#2A2A3A"}`,borderRadius:3,cursor:"pointer",color:isDone?phase.color:"#555",fontSize:10,fontFamily:"'Courier New',monospace",fontWeight:700,transition:"all 0.2s"}}
                                      onMouseEnter={e=>{e.currentTarget.style.borderColor=phase.color;e.currentTarget.style.color=phase.color;}}
                                      onMouseLeave={e=>{e.currentTarget.style.borderColor=isDone?phase.color+"44":"#2A2A3A";e.currentTarget.style.color=isDone?phase.color:"#555";}}>
                                      {isDone?"✓ COMPLETED":"○ MARK AS COMPLETE"}
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{marginTop:36,paddingTop:18,borderTop:"1px solid #1E1E2A",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
              <div style={{fontSize:9,color:"#2A2A3A",letterSpacing:"0.2em"}}>ESTIMATED TIME: 12–24 MONTHS · ALL FREE</div>
              <div style={{display:"flex",gap:18}}>{["Junior","Mid","Senior"].map((l,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:4}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:["#FF6B35","#FFD23F","#06FFA5"][i]}}/>
                  <span style={{fontSize:9,color:"#444"}}>{l}</span>
                </div>
              ))}</div>
            </div>
          </div>
        )}

        {/* ═══ SCHEDULE ═══ */}
        {page==="schedule"&&(
          <div style={{maxWidth:1100,margin:"0 auto",padding:"28px 20px"}}>
            <div style={{marginBottom:32,borderLeft:"3px solid #38BDF8",paddingLeft:20}}>
              <div style={{fontSize:10,color:"#38BDF8",letterSpacing:"0.3em",marginBottom:6}}>DAILY ROTATION</div>
              <h1 style={{fontSize:"clamp(24px,5vw,44px)",fontWeight:900,letterSpacing:"-0.02em",lineHeight:1,margin:0,fontFamily:"Georgia,serif"}}>Study <span style={{color:"#38BDF8"}}>Schedule</span></h1>
              <p style={{marginTop:10,color:"#555",fontSize:12}}>{fmtDate(now)} · Total: {Math.floor(TOTAL_DAILY/60)}h {TOTAL_DAILY%60}m per day</p>
            </div>

            {/* Live clock */}
            <div style={{marginBottom:28,background:"#0D0D15",border:"1px solid #1E1E2A",borderRadius:8,padding:"22px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:14}}>
              <div>
                <div style={{fontSize:9,color:"#444",letterSpacing:"0.25em",marginBottom:5}}>CURRENT TIME</div>
                <div style={{fontSize:"clamp(32px,7vw,58px)",fontWeight:900,color:"#E8E8E8",fontFamily:"Georgia,serif",letterSpacing:"0.04em",lineHeight:1}}>{fmtTime(now)}</div>
                <div style={{fontSize:11,color:"#555",marginTop:5}}>{fmtDate(now)}</div>
              </div>
              {currentSlot?(
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:9,color:"#444",letterSpacing:"0.25em",marginBottom:5}}>NOW STUDYING</div>
                  <div style={{fontSize:20,fontWeight:900,color:currentSlot.slot.color,fontFamily:"Georgia,serif"}}>{currentSlot.slot.icon} {currentSlot.slot.label}</div>
                  <div style={{marginTop:8,width:180,height:5,background:"#111118",borderRadius:99,overflow:"hidden",marginLeft:"auto"}}>
                    <div style={{height:"100%",width:`${currentSlot.progress}%`,background:currentSlot.slot.color,borderRadius:99,transition:"width 1s",boxShadow:`0 0 8px ${currentSlot.slot.color}55`}}/>
                  </div>
                  <div style={{fontSize:10,color:currentSlot.slot.color,marginTop:3}}>{currentSlot.progress}% complete</div>
                </div>
              ):(
                <div style={{textAlign:"right",color:"#333",fontSize:11}}>No active session right now</div>
              )}
            </div>

            {/* Notif banner */}
            {!notifGranted&&(
              <div style={{marginBottom:18,padding:"12px 16px",background:"#FFD23F0D",border:"1px solid #FFD23F25",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
                <div>
                  <div style={{fontSize:12,color:"#FFD23F",fontWeight:700,marginBottom:2}}>🔔 PC Notifications Enable Karo</div>
                  <div style={{fontSize:11,color:"#555"}}>Jab subject change ho to automatic reminder milega</div>
                </div>
                <button onClick={()=>{requestNotifPermission();setTimeout(()=>setNotifGranted("Notification"in window&&Notification.permission==="granted"),1000);}}
                  style={{padding:"7px 14px",background:"#FFD23F18",border:"1px solid #FFD23F44",borderRadius:3,cursor:"pointer",color:"#FFD23F",fontSize:11,fontFamily:"'Courier New',monospace",fontWeight:700}}>
                  ENABLE
                </button>
              </div>
            )}

            {/* Schedule cards */}
            <div style={{display:"flex",flexDirection:"column",gap:9}}>
              {SCHEDULE.map((slot)=>{
                const isDone=schedDone[slot.id];const isCurrent=currentSlot?.slot?.id===slot.id;
                const[sh,sm]=slot.start.split(":").map(Number);const endMins=sh*60+sm+slot.duration;
                const endStr=`${pad(Math.floor(endMins/60))}:${pad(endMins%60)}`;
                return(
                  <div key={slot.id} style={{background:isCurrent?slot.color+"0C":"#0D0D15",border:`1px solid ${isCurrent?slot.color+"44":isDone?slot.color+"28":"#1E1E2A"}`,borderRadius:6,padding:"16px 18px",transition:"all 0.3s",boxShadow:isCurrent?`0 0 16px ${slot.color}0E`:"none"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
                      <div style={{display:"flex",alignItems:"center",gap:11}}>
                        <div style={{width:40,height:40,borderRadius:7,background:slot.color+"16",border:`1px solid ${slot.color}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{slot.icon}</div>
                        <div>
                          <div style={{display:"flex",alignItems:"center",gap:7}}>
                            <span style={{fontSize:14,fontWeight:700,color:isCurrent?slot.color:isDone?slot.color:"#E8E8E8",fontFamily:"Georgia,serif"}}>{slot.label}</span>
                            {isCurrent&&<span style={{fontSize:9,color:slot.color,background:slot.color+"18",border:`1px solid ${slot.color}33`,borderRadius:99,padding:"2px 7px",fontWeight:700}}>LIVE</span>}
                            {isDone&&!isCurrent&&<span style={{fontSize:9,color:"#06FFA5",background:"#06FFA50E",border:"1px solid #06FFA522",borderRadius:99,padding:"2px 7px",fontWeight:700}}>✓ DONE</span>}
                          </div>
                          <div style={{fontSize:10,color:"#444",marginTop:2}}>{slot.start} – {endStr} · {slot.duration>=60?`${Math.floor(slot.duration/60)}h${slot.duration%60>0?" "+slot.duration%60+"m":""}`:slot.duration+"m"}</div>
                        </div>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:10}}>
                        <div style={{textAlign:"right"}}>
                          <div style={{fontSize:10,color:slot.color,fontWeight:700,marginBottom:3}}>{Math.round((slot.duration/TOTAL_DAILY)*100)}% of day</div>
                          <div style={{width:88,height:3,background:"#111118",borderRadius:99,overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${Math.round((slot.duration/TOTAL_DAILY)*100)}%`,background:slot.color,borderRadius:99}}/>
                          </div>
                        </div>
                        {isCurrent&&(
                          <div style={{textAlign:"right"}}>
                            <div style={{fontSize:10,color:slot.color,marginBottom:3}}>{currentSlot.progress}%</div>
                            <div style={{width:70,height:3,background:"#111118",borderRadius:99,overflow:"hidden"}}>
                              <div style={{height:"100%",width:`${currentSlot.progress}%`,background:slot.color,borderRadius:99,transition:"width 1s",boxShadow:`0 0 6px ${slot.color}`}}/>
                            </div>
                          </div>
                        )}
                        <button onClick={()=>{setSchedDone(p=>({...p,[slot.id]:!isDone}));if(!isDone)sendNotif(`✅ ${slot.label} Complete!`,`Wah! Keep going! 🔥`);}}
                          style={{padding:"6px 12px",background:isDone?slot.color+"18":"transparent",border:`1px solid ${isDone?slot.color+"44":"#2A2A3A"}`,borderRadius:3,cursor:"pointer",color:isDone?slot.color:"#444",fontSize:10,fontFamily:"'Courier New',monospace",fontWeight:700,transition:"all 0.2s"}}
                          onMouseEnter={e=>{e.currentTarget.style.borderColor=slot.color;e.currentTarget.style.color=slot.color;}}
                          onMouseLeave={e=>{e.currentTarget.style.borderColor=isDone?slot.color+"44":"#2A2A3A";e.currentTarget.style.color=isDone?slot.color:"#444";}}>
                          {isDone?"✓ DONE":"MARK DONE"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Daily summary */}
            <div style={{marginTop:20,background:"#0D0D15",border:"1px solid #1E1E2A",borderRadius:6,padding:"14px 18px"}}>
              <div style={{fontSize:9,color:"#444",letterSpacing:"0.2em",marginBottom:10}}>TODAY'S SUMMARY</div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:12}}>
                {SCHEDULE.map(slot=>(
                  <div key={slot.id} style={{display:"flex",alignItems:"center",gap:5}}>
                    <div style={{width:7,height:7,borderRadius:"50%",background:schedDone[slot.id]?slot.color:"#1E1E2A",border:`1px solid ${slot.color}`,transition:"background 0.3s"}}/>
                    <span style={{fontSize:10,color:schedDone[slot.id]?slot.color:"#444"}}>{slot.label}</span>
                  </div>
                ))}
              </div>
              <div style={{fontSize:10,color:"#444",marginBottom:6}}>{Object.values(schedDone).filter(Boolean).length}/{SCHEDULE.length} subjects done today</div>
              <div style={{height:4,background:"#111118",borderRadius:99,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${Math.round((Object.values(schedDone).filter(Boolean).length/SCHEDULE.length)*100)}%`,background:"linear-gradient(90deg,#FF6B35,#06FFA5)",borderRadius:99,transition:"width 0.5s"}}/>
              </div>
            </div>
          </div>
        )}

        {/* ═══ QUESTIONS (AI-POWERED) ═══ */}
        {page==="questions"&&(
          <div style={{maxWidth:1100,margin:"0 auto",padding:"28px 20px"}}>
            <div style={{marginBottom:24,borderLeft:"3px solid #FFD23F",paddingLeft:20}}>
              <div style={{fontSize:10,color:"#FFD23F",letterSpacing:"0.3em",marginBottom:6}}>AI-POWERED PRACTICE</div>
              <h1 style={{fontSize:"clamp(22px,4.5vw,40px)",fontWeight:900,letterSpacing:"-0.02em",lineHeight:1,margin:0,fontFamily:"Georgia,serif"}}>Question <span style={{color:"#FFD23F"}}>Bank</span></h1>
              <p style={{marginTop:8,color:"#555",fontSize:12}}>AI se 15 fresh questions generate hote hain per topic · Total 35 topics = 525 questions</p>
            </div>

            {/* Stats bar */}
            <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
              {[
                {l:"TOPICS",v:ALL_TOPICS.length,c:"#38BDF8"},
                {l:"LOADED",v:Object.keys(aiQuestions).length,c:"#06FFA5"},
                {l:"QUESTIONS",v:Object.keys(aiQuestions).length*15,c:"#FFD23F"},
                {l:"SOLVED",v:Object.values(qDone).filter(Boolean).length,c:"#F472B6"},
              ].map((s,i)=>(
                <div key={i} style={{background:"#0D0D15",border:"1px solid #1E1E2A",borderRadius:6,padding:"10px 16px",textAlign:"center",minWidth:80}}>
                  <div style={{fontSize:20,fontWeight:900,color:s.c,fontFamily:"Georgia,serif",lineHeight:1}}>{s.v}</div>
                  <div style={{fontSize:8,color:"#444",letterSpacing:"0.15em",marginTop:3}}>{s.l}</div>
                </div>
              ))}
              {/* Load all button */}
              <button
                onClick={async()=>{
                  const unloaded=ALL_TOPICS.filter(t=>!aiQuestions[t]);
                  for(const t of unloaded){
                    setLoadingQ(true);
                    try{const qs=await generateQuestions(t);setAiQuestions(prev=>({...prev,[t]:qs}));}
                    catch(e){}
                  }
                  setLoadingQ(false);
                }}
                disabled={loadingQ||Object.keys(aiQuestions).length===ALL_TOPICS.length}
                style={{background:"#FFD23F18",border:"1px solid #FFD23F44",borderRadius:6,padding:"10px 16px",cursor:"pointer",color:"#FFD23F",fontSize:10,fontFamily:"'Courier New',monospace",fontWeight:700,opacity:loadingQ?0.6:1,alignSelf:"stretch",display:"flex",alignItems:"center",gap:6}}>
                {loadingQ?"⏳ LOADING...":Object.keys(aiQuestions).length===ALL_TOPICS.length?"✓ ALL LOADED":"⚡ LOAD ALL TOPICS"}
              </button>
            </div>

            {/* Search + Filter */}
            <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap",alignItems:"center"}}>
              <input
                value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="Search questions..."
                style={{flex:1,minWidth:200,padding:"8px 12px",background:"#0D0D15",border:"1px solid #2A2A3A",borderRadius:4,color:"#E8E8E8",fontSize:11,fontFamily:"'Courier New',monospace",outline:"none"}}
                onFocus={e=>{e.target.style.borderColor="#FFD23F55";}} onBlur={e=>{e.target.style.borderColor="#2A2A3A";}}
              />
              {["all","easy","mid","hard"].map(f=>(
                <button key={f} onClick={()=>setQFilter(f)}
                  style={{padding:"7px 14px",background:qFilter===f?{all:"#38BDF818",easy:"#06FFA518",mid:"#FFD23F18",hard:"#F472B618"}[f]:"transparent",border:`1px solid ${qFilter===f?{all:"#38BDF844",easy:"#06FFA544",mid:"#FFD23F44",hard:"#F472B644"}[f]:"#2A2A3A"}`,borderRadius:4,cursor:"pointer",color:qFilter===f?{all:"#38BDF8",easy:"#06FFA5",mid:"#FFD23F",hard:"#F472B6"}[f]:"#555",fontSize:10,fontFamily:"'Courier New',monospace",fontWeight:qFilter===f?700:400,transition:"all 0.2s"}}>
                  {f==="all"?"ALL":f==="easy"?"🟢 EASY":f==="mid"?"🟡 MEDIUM":"🔴 HARD"}
                </button>
              ))}
            </div>

            {/* Topic pills */}
            <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:22}}>
              {ALL_TOPICS.map(topic=>{
                const sel=selTopic===topic;
                const isLoaded=!!aiQuestions[topic];
                const doneQ=isLoaded?Object.keys(qDone).filter(k=>k.startsWith(topic+"::")&&qDone[k]).length:0;
                const isCmp=completedTopics.includes(topic);
                return(
                  <button key={topic} onClick={()=>setSelTopic(sel?null:topic)}
                    style={{padding:"6px 11px",background:sel?"#FFD23F16":isCmp?"#06FFA50E":"#0D0D15",border:`1px solid ${sel?"#FFD23F55":isCmp?"#06FFA530":isLoaded?"#2A2A3A":"#1A1A22"}`,borderRadius:4,cursor:"pointer",color:sel?"#FFD23F":isCmp?"#06FFA5":isLoaded?"#888":"#444",fontSize:10,fontFamily:"'Courier New',monospace",fontWeight:sel?700:400,transition:"all 0.2s",display:"flex",alignItems:"center",gap:5,position:"relative"}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="#FFD23F44";e.currentTarget.style.color="#FFD23F";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=sel?"#FFD23F55":isCmp?"#06FFA530":isLoaded?"#2A2A3A":"#1A1A22";e.currentTarget.style.color=sel?"#FFD23F":isCmp?"#06FFA5":isLoaded?"#888":"#444";}}>
                    {isCmp&&<span style={{fontSize:8,color:"#06FFA5"}}>✓</span>}
                    {isLoaded&&!isCmp&&<span style={{fontSize:7,color:"#38BDF8"}}>●</span>}
                    {topic}
                    {doneQ>0&&<span style={{fontSize:8,background:"#FFD23F18",borderRadius:99,padding:"1px 5px",color:"#FFD23F"}}>{doneQ}/15</span>}
                  </button>
                );
              })}
            </div>

            {/* Loading state */}
            {loadingQ&&selTopic&&!curQs&&(
              <div style={{background:"#0D0D15",border:"1px solid #FFD23F33",borderRadius:8,padding:"40px 20px",textAlign:"center"}}>
                <div style={{fontSize:28,marginBottom:12}}>🤖</div>
                <div style={{fontSize:14,color:"#FFD23F",fontWeight:700,marginBottom:6}}>AI Questions Generate Ho Rahe Hain...</div>
                <div style={{fontSize:11,color:"#555",marginBottom:20}}>Claude AI "{selTopic}" ke liye 15 unique questions bana raha hai</div>
                <div style={{width:200,height:3,background:"#1A1A22",borderRadius:99,overflow:"hidden",margin:"0 auto"}}>
                  <div style={{height:"100%",width:"60%",background:"linear-gradient(90deg,#FFD23F,#FF6B35)",borderRadius:99,animation:"none"}}/>
                </div>
              </div>
            )}

            {/* Error state */}
            {qError&&(
              <div style={{background:"#FF000012",border:"1px solid #FF000033",borderRadius:6,padding:"14px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,marginBottom:16}}>
                <span style={{fontSize:12,color:"#FF6666"}}>{qError}</span>
                <button onClick={()=>{setQError(null);if(selTopic)loadQuestions(selTopic);}}
                  style={{padding:"5px 12px",background:"#FF000020",border:"1px solid #FF000044",borderRadius:3,cursor:"pointer",color:"#FF6666",fontSize:10,fontFamily:"'Courier New',monospace",fontWeight:700}}>
                  RETRY
                </button>
              </div>
            )}

            {/* Questions display */}
            {selTopic&&curQs&&(()=>{
              const pct=totalQs>0?Math.round((doneQsCount/totalQs)*100):0;
              return(
                <div>
                  {/* Topic header */}
                  <div style={{marginBottom:16,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <h2 style={{fontSize:18,fontWeight:900,color:"#FFD23F",fontFamily:"Georgia,serif",margin:0}}>{selTopic}</h2>
                      {completedTopics.includes(selTopic)&&<span style={{fontSize:9,color:"#06FFA5",background:"#06FFA512",border:"1px solid #06FFA525",borderRadius:99,padding:"3px 9px",fontWeight:700}}>✓ Topic Done</span>}
                      <span style={{fontSize:9,color:"#38BDF8",background:"#38BDF812",border:"1px solid #38BDF825",borderRadius:99,padding:"3px 9px"}}>AI Generated</span>
                    </div>
                    <button onClick={()=>{
                      setAiQuestions(prev=>{const n={...prev};delete n[selTopic];return n;});
                      setTimeout(()=>loadQuestions(selTopic),100);
                    }} style={{padding:"5px 12px",background:"transparent",border:"1px solid #2A2A3A",borderRadius:3,cursor:"pointer",color:"#555",fontSize:9,fontFamily:"'Courier New',monospace",transition:"all 0.2s"}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor="#FFD23F44";e.currentTarget.style.color="#FFD23F";}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor="#2A2A3A";e.currentTarget.style.color="#555";}}>
                      🔄 REGENERATE
                    </button>
                  </div>

                  {/* Progress summary */}
                  <div style={{background:"#0D0D15",border:"1px solid #1E1E2A",borderRadius:6,padding:"14px 16px",marginBottom:20}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,flexWrap:"wrap",gap:8}}>
                      <div style={{display:"flex",gap:16}}>
                        {[{l:"Easy",v:curQs.easy.filter((_,i)=>qDone[`${selTopic}::easy::${i}`]).length,t:curQs.easy.length,c:"#06FFA5"},
                          {l:"Medium",v:curQs.mid.filter((_,i)=>qDone[`${selTopic}::mid::${i}`]).length,t:curQs.mid.length,c:"#FFD23F"},
                          {l:"Hard",v:curQs.hard.filter((_,i)=>qDone[`${selTopic}::hard::${i}`]).length,t:curQs.hard.length,c:"#F472B6"}
                        ].map((s,i)=>(
                          <div key={i} style={{textAlign:"center"}}>
                            <div style={{fontSize:14,fontWeight:900,color:s.c,fontFamily:"Georgia,serif"}}>{s.v}/{s.t}</div>
                            <div style={{fontSize:8,color:"#444",letterSpacing:"0.1em"}}>{s.l}</div>
                          </div>
                        ))}
                      </div>
                      <span style={{fontSize:12,color:"#FFD23F",fontWeight:700}}>{doneQsCount}/{totalQs} · {pct}%</span>
                    </div>
                    <div style={{height:5,background:"#111118",borderRadius:99,overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#06FFA5,#FFD23F,#F472B6)",borderRadius:99,transition:"width 0.5s"}}/>
                    </div>
                  </div>

                  {/* Questions by level */}
                  {[{level:"easy",label:"EASY",color:"#06FFA5",icon:"🟢"},{level:"mid",label:"MEDIUM",color:"#FFD23F",icon:"🟡"},{level:"hard",label:"HARD",color:"#F472B6",icon:"🔴"}]
                    .filter(({level})=>qFilter==="all"||qFilter===level||(qFilter==="mid"&&level==="mid"))
                    .map(({level,label,color,icon})=>{
                      const qs=curQs[level].filter(q=>!searchQ||q.toLowerCase().includes(searchQ.toLowerCase()));
                      if(qs.length===0&&searchQ)return null;
                      return(
                        <div key={level} style={{marginBottom:20}}>
                          <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:10}}>
                            <span style={{fontSize:14}}>{icon}</span>
                            <span style={{fontSize:10,color,letterSpacing:"0.18em",fontWeight:700}}>{label}</span>
                            <span style={{fontSize:9,color:"#444"}}>({curQs[level].length} questions)</span>
                            <div style={{flex:1,height:1,background:color+"18"}}/>
                            <span style={{fontSize:9,color:"#444"}}>
                              {curQs[level].filter((_,i)=>qDone[`${selTopic}::${level}::${i}`]).length}/{curQs[level].length} done
                            </span>
                          </div>
                          <div style={{display:"flex",flexDirection:"column",gap:6}}>
                            {curQs[level].map((q,qi)=>{
                              if(searchQ&&!q.toLowerCase().includes(searchQ.toLowerCase()))return null;
                              const qKey=`${selTopic}::${level}::${qi}`;const isDone=qDone[qKey];
                              return(
                                <div key={qi} style={{display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",background:isDone?color+"0C":"#0D0D15",border:`1px solid ${isDone?color+"33":"#1E1E2A"}`,borderRadius:4,transition:"all 0.2s",cursor:"pointer"}}
                                  onClick={()=>setQDone(p=>({...p,[qKey]:!isDone}))}>
                                  <button style={{width:20,height:20,borderRadius:"50%",border:`2px solid ${isDone?color:"#2A2A3A"}`,background:isDone?color:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:isDone?"#0A0A0F":"#333",fontWeight:900,transition:"all 0.2s",flexShrink:0,marginTop:2,boxShadow:isDone?`0 0 6px ${color}66`:"none"}}
                                    onMouseEnter={e=>{if(!isDone){e.currentTarget.style.borderColor=color;e.currentTarget.style.color=color;}}}
                                    onMouseLeave={e=>{if(!isDone){e.currentTarget.style.borderColor="#2A2A3A";e.currentTarget.style.color="#333";}}}>✓</button>
                                  <div style={{flex:1}}>
                                    <span style={{fontSize:13,color:isDone?"#3A3A4A":"#D0D0D0",textDecoration:isDone?"line-through":"none",lineHeight:1.6,transition:"all 0.2s"}}>{q}</span>
                                    <div style={{marginTop:4,display:"flex",gap:6}}>
                                      <span style={{fontSize:8,color:color,background:color+"12",borderRadius:3,padding:"1px 5px",letterSpacing:"0.05em"}}>{label}</span>
                                      {isDone&&<span style={{fontSize:8,color:"#06FFA5",letterSpacing:"0.05em"}}>✓ SOLVED</span>}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                </div>
              );
            })()}

            {/* Empty state */}
            {!selTopic&&(
              <div style={{textAlign:"center",padding:"48px 20px"}}>
                <div style={{fontSize:40,marginBottom:12}}>🤖</div>
                <div style={{fontSize:15,color:"#E8E8E8",fontFamily:"Georgia,serif",fontWeight:700,marginBottom:6}}>AI Question Generator</div>
                <div style={{fontSize:12,color:"#555",marginBottom:16}}>Koi bhi topic select karo — Claude AI turant 15 unique questions generate karega</div>
                <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
                  {["React","System Design","Data Structures & Algorithms","Node.js","SQL (PostgreSQL)"].map(t=>(
                    <button key={t} onClick={()=>setSelTopic(t)}
                      style={{padding:"7px 14px",background:"#0D0D15",border:"1px solid #2A2A3A",borderRadius:4,cursor:"pointer",color:"#888",fontSize:11,fontFamily:"'Courier New',monospace",transition:"all 0.2s"}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor="#FFD23F44";e.currentTarget.style.color="#FFD23F";}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor="#2A2A3A";e.currentTarget.style.color="#888";}}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}