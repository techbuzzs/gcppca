import {useEffect,useState} from "react";
import {choices,metric} from "./types";
import type {Inputs,Model} from "./types";
const domains=["Design and planning","Managing and provisioning","Security and compliance","Analysis and optimization","Managing implementation","Reliability"];
const caseStudies=[
 ["Mountkirk Games","Global multiplayer workload","Separate transactional game state from event analytics. Consider regional service placement, managed scaling, and latency budgets."],
 ["EHR Healthcare","Health records and hybrid connectivity","Map identity, audit, data residency, and private connectivity before choosing the application and database migration plan."],
 ["TerramEarth","Field-device telemetry","Buffer intermittent uploads and route large event streams independently of historical analytics."],
 ["Helicopter Racing League","Live media distribution","Plan ingestion, packaging, distributed delivery, and fault isolation around regional fan traffic."]
];
const bank=[
 ["Globally replicated relational transactions with strong consistency","Spanner","Cloud SQL","BigQuery","Spanner distributes strongly consistent relational transactions across regions."],
 ["Run a stateless HTTP container that can scale down with low traffic","Cloud Run","Cloud Storage","Spanner","Cloud Run provides managed HTTP container services and supports scale-to-zero configurations."],
 ["Stream analytical events independently from event producers","Pub/Sub","Cloud DNS","Cloud VPN","Pub/Sub decouples publishers and subscribers through topics and subscriptions."],
 ["Serve massive row-key lookups for time-series device data","Bigtable","Cloud SQL","Cloud DNS","Bigtable supports high-throughput access by row key and time-series schema patterns."],
 ["Load parquet files for interactive warehouse SQL","BigQuery","Compute Engine","Cloud NAT","BigQuery is a managed SQL analytics warehouse."],
 ["Run workloads that must use Kubernetes APIs and operators","Google Kubernetes Engine","Cloud Run","Cloud CDN","GKE manages Kubernetes clusters and supports Kubernetes-native controllers."],
 ["Keep object archives with infrequent access and long retention","Cloud Storage Archive","Local SSD","Memorystore","Archive storage is suitable when access is infrequent and storage duration is long."],
 ["Provision repeatable environments with a declarative plan","Terraform","Cloud Logging","Cloud DNS","Terraform describes resources as code and provides an execution plan."],
 ["Assign project identifiers, billing, and hierarchical guardrails","Resource Manager","Cloud Run","Cloud CDN","Resource Manager organizes resources under projects, folders, and organizations."],
 ["Give private VMs outbound internet without public NIC addresses","Cloud NAT","Cloud DNS","Cloud Armor","Cloud NAT provides outbound address translation to eligible workloads."],
 ["Connect an office over an encrypted internet tunnel","HA VPN","Cloud CDN","Cloud Tasks","HA VPN connects private networks through IPsec tunnels."],
 ["Attach a managed PostgreSQL database to a private VPC","Cloud SQL private IP","Cloud Storage","Cloud Functions","Private IP provides a private network path to a Cloud SQL instance."],
 ["Control internal routing between Google and peer networks","Cloud Router","Cloud CDN","Cloud Build","Cloud Router exchanges routes via BGP for supported hybrid products."],
 ["Distribute shared network administration across projects","Shared VPC","Cloud Tasks","BigQuery","Shared VPC lets a host project provide network resources to service projects."],
 ["Avoid long-lived key files for external workloads","Workload Identity Federation","Cloud Armor","Cloud Storage","Federation exchanges external identity for short-lived Google credentials."],
 ["Store and rotate application credential values","Secret Manager","Cloud DNS","Cloud Scheduler","Secret Manager stores versioned secrets and supports controlled access."],
 ["Maintain cryptographic keys with permissions and rotation","Cloud KMS","Cloud Build","Cloud CDN","Cloud KMS manages cryptographic keys independently from application secrets."],
 ["Set an organization-wide restriction on allowed deployment locations","Organization Policy","Cloud Monitoring","Cloud Run","Organization Policy applies supported constraints across the resource hierarchy."],
 ["Place a service perimeter around supported managed data APIs","VPC Service Controls","Cloud NAT","Cloud SQL","VPC Service Controls helps reduce data exfiltration across defined perimeters."],
 ["Capture changes to administrative configuration for review","Cloud Audit Logs","Cloud CDN","Cloud Tasks","Admin Activity logs record configuration and metadata changes."],
 ["Block abusive requests at a supported HTTP load balancer","Cloud Armor","Cloud DNS","Cloud Scheduler","Cloud Armor provides policy enforcement at supported load balancers."],
 ["Identify low-use resources and candidate cost savings","Recommender","Cloud Tasks","Cloud VPN","Recommender surfaces workload-specific improvement suggestions."],
 ["Track latency against a defined service objective","Cloud Monitoring","Cloud Source Repositories","Cloud DNS","Cloud Monitoring can track indicators and service objectives."],
 ["Find which calls dominate end-to-end request latency","Cloud Trace","Cloud Storage","Cloud NAT","Cloud Trace collects and visualizes distributed request spans."],
 ["Run reproducible cost reports by project and label","Cloud Billing export to BigQuery","Cloud Scheduler","Cloud Deploy","Billing export puts detailed billing records in a queryable dataset."],
 ["Measure paid service use against a monthly alert threshold","Cloud Billing budgets","Cloud DNS","Cloud Storage","Budgets can send alerts as cost thresholds are approached or exceeded."],
 ["Analyze archived service logs with flexible SQL","Log sink to BigQuery","Cloud Armor","Cloud VPN","A log sink can route selected log entries to BigQuery for analysis."],
 ["Run a managed stream and batch transformation pipeline","Dataflow","Cloud SQL","Cloud DNS","Dataflow runs Apache Beam pipelines for bounded or streaming data."],
 ["Promote a release through staged targets with approvals","Cloud Deploy","Cloud DNS","Cloud KMS","Cloud Deploy manages release promotion and approvals through delivery pipelines."],
 ["Build a container and publish its image automatically","Cloud Build","Cloud NAT","Cloud DNS","Cloud Build executes build steps and can publish container images."],
 ["Store private container versions for deployment","Artifact Registry","Cloud Scheduler","Cloud SQL","Artifact Registry stores and manages container images and packages."],
 ["Schedule a recurring HTTP endpoint call","Cloud Scheduler","Bigtable","Cloud NAT","Cloud Scheduler triggers recurring jobs on a cron-like schedule."],
 ["Retry individual asynchronous HTTP requests with backoff","Cloud Tasks","Cloud CDN","Cloud Router","Cloud Tasks manages queued execution of individual HTTP tasks."],
 ["Coordinate multi-step calls across service APIs","Workflows","Cloud DNS","Cloud NAT","Workflows runs ordered, conditional service steps with retry policies."],
 ["Copy an existing PostgreSQL database with low cutover downtime","Database Migration Service","Cloud CDN","Cloud KMS","Database Migration Service supports continuous replication for applicable migrations."],
 ["Keep serving through a single-zone VM failure","Regional managed instance group","Single VM","Cloud Scheduler","A regional managed group can distribute instances across multiple zones."],
 ["Recover a managed SQL database from accidental edits","Point-in-time recovery","Cloud CDN","Cloud NAT","Point-in-time recovery can restore to a pre-incident state within the retained period."],
 ["Reduce read latency for static contents worldwide","Cloud CDN","Cloud SQL","Cloud Router","Cloud CDN caches eligible content at edge locations."],
 ["Route viewers to healthy global HTTP backends","Global external Application Load Balancer","Cloud Scheduler","BigQuery","The global application load balancer routes HTTP traffic to configured healthy backends."],
 ["Inspect and alert on website availability from outside the service","Uptime checks","Cloud KMS","Cloud Tasks","Uptime checks make probes from monitored locations."],
 ["Stop a failing event from being redelivered indefinitely","Pub/Sub dead-letter topic","Cloud DNS","Cloud CDN","A dead-letter topic can receive messages after delivery attempts are exhausted."],
 ["Protect a bucket from accidental data removal using retained versions","Cloud Storage soft delete","Cloud NAT","Cloud Scheduler","Soft delete retains recently deleted objects for a configured duration."]
] as const;
function Drill({v,update}:{v:Inputs;update:(next:Inputs)=>void}){
 const [answer,setAnswer]=useState(""),[visible,setVisible]=useState(false),[end,setEnd]=useState(0),[now,setNow]=useState(Date.now);
 useEffect(()=>{if(!end)return;const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id);},[end]);
 const stats=JSON.parse(v.scores) as Record<string,string>,saved=JSON.parse(v.saved) as number[];
 const pool=bank.map((_,i)=>i).filter(i=>(v.domain==="All domains"||domains[Math.floor(i/7)]===v.domain)&&(v.mode!=="Bookmarks"||saved.includes(i)));
 if(v.mode==="Case studies")return <div className="bench-label">{caseStudies.map(([title,goal,detail])=><details key={title}><summary>{title} · {goal}</summary><p>{detail}</p></details>)}<a href="https://cloud.google.com/learn/certification/cloud-architect" target="_blank" rel="noreferrer">Official certification guide and current cases</a></div>;
 if(v.mode==="Decision tree")return <section className="bench-label"><h3>{v.constraint}</h3><p>{({"Global relational consistency":"Spanner suits strong relational transactions across locations. Confirm write latency and placement.","Low-latency large row-key access":"Bigtable suits row-key scans and lookups. Design keys around access patterns.","Managed HTTP container":"Cloud Run is a candidate for stateless request-driven containers.","Kubernetes API access":"GKE is a candidate when operators and Kubernetes APIs are requirements."})[v.constraint]}</p></section>;
 if(!pool.length)return <p className="bench-label">No bookmarked questions match this domain.</p>;
 const index=pool[(Number(v.index)||0)%pool.length]??pool[0],q=bank[index];
 const options=[q[1],q[2],q[3]].sort((a,b)=>a.localeCompare(b));
 return <section className="bench-label"><h3>{q[0]}</h3>{end>0&&<p>Mock remaining: {Math.max(0,Math.ceil((end-now)/1000))} s</p>}<div className="tool-actions">{options.map(option=><button type="button" className="button-outline" key={option} disabled={visible||end>0&&now>=end} onClick={()=>{setAnswer(option);setVisible(true);update({...v,scores:JSON.stringify({...stats,[index]:option})});}}>{option}</button>)}</div>
 {visible&&<p>{answer===q[1]?"Correct. ":"Correct choice: "+q[1]+". "}{q[4]} The other choices, {q[2]} and {q[3]}, do not address the highlighted requirement in this scenario.</p>}
 <div className="tool-actions"><button type="button" className="button-outline" onClick={()=>{setVisible(false);update({...v,index:String(((Number(v.index)||0)+1)%pool.length)});}}>Next question</button><button type="button" className="button-outline" onClick={()=>update({...v,saved:JSON.stringify(saved.includes(index)?saved.filter(i=>i!==index):[...saved,index])})}>{saved.includes(index)?"Remove bookmark":"Bookmark question"}</button><button type="button" className="button-outline" onClick={()=>{const start=Date.now();setNow(start);setEnd(start+15*60000);setVisible(false);update({...v,index:"0"});}}>Start 15-minute mock</button></div></section>;
}
export const model:Model={initial:{mode:"Domain scenarios",domain:"All domains",constraint:"Global relational consistency",index:"0",scores:"{}",saved:"[]"},autoSave:true,extra:({inputs,update})=><Drill v={inputs} update={update}/>,
 fields:[{key:"mode",label:"Study mode",kind:"select",options:choices(["Domain scenarios","Bookmarks","Case studies","Decision tree"])},{key:"domain",label:"Domain filter",kind:"select",options:choices(["All domains",...domains])},{key:"constraint",label:"Decision tree constraint",kind:"select",options:choices(["Global relational consistency","Low-latency large row-key access","Managed HTTP container","Kubernetes API access"])}],
 run(v){const stats=JSON.parse(v.scores) as Record<string,string>,saved=JSON.parse(v.saved) as number[];
 const rows=domains.map((name,i)=>{const segment=bank.slice(i*7,i*7+7);return [name,segment.filter((_,j)=>stats[i*7+j]).length,segment.filter((q,j)=>stats[i*7+j]===q[1]).length];});
 return{metrics:[metric("Original questions",bank.length),metric("Answered",Object.keys(stats).length),metric("Bookmarked",saved.length)],table:{headers:["Domain","Answered","Correct"],rows},text:"Cloud architect practice progress\n"+rows.map(r=>r[0]+": "+r[2]+"/7 correct").join("\n"),copyLabel:"Share score card",caption:"Original exercises and case summaries for practice. Use the official exam guide for the current exam scope."};}
};
