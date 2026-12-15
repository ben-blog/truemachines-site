(function(){
const host=document.getElementById('rtflow');if(!host)return;
const INK='#141210',MU='#5c4d1a',ZN='#fff3c2',RD='#a3300a',VI='#5b3fd6',BL='#2b59c3',GR='#08665a',MG='#b0154f',NE='#6b6656';
const W=1740,H=800;
const c=t=>`<code>${t}</code>`;
const N={
Z1:{t:'z',x:316,y:288,w:624,h:561.2,c:RD,a:'1  Development',b:'Building, with the Unified SoT in Git',i:'When source material arrives, the Workflow Management agent opens a branch. At each stage the assigned agent writes the documents and a person approves them. Only approved work is merged to main.'},
Z2:{t:'z',x:1355,y:288,w:762,h:561.2,c:GR,a:'2  Field',b:'Field agents run the baseline as Skills',i:'The next action is set from a customer change or an advisor’s request, and the Orchestrator calls the agent for that action. The agent loads the business baseline as a Skill and runs it.'},
Z3:{t:'z',x:870,y:688,w:1732,h:214,c:NE,a:'3  Operations',b:'Business and IT',i:'Detects anomalies in field and system records, finds the cause and proposes action. People decide, and the result is registered as source material and returns to development.'},
SOT:{t:'o',x:801,y:126.7,w:306,h:238.6,c:GR,a:'Unified SoT',b:'Git main',i:'One original shared by the three zones. Only merged content is in force, and every merge gets a release tag. Field agents never read Git directly; they read the copies.'},
BASE:{t:'b',x:801,y:68,w:286,h:52,c:GR,a:'Baseline = field Skills',b:'Process Definition · Norm · Term',hl:1,i:'Current business rules and the Skills of field agents. Process Definition steps are the procedure, the Norms that apply to a step are the criteria, and Terms are the vocabulary. No separate Skill files are made.'},
WIKI:{t:'b',x:727,y:123,w:138,h:46,c:BL,a:'Business Wiki',b:'Background, tips',i:'Background knowledge and practical tips from the business. Reference only, not a norm; where it conflicts with the business baseline, the baseline prevails.'},
STD:{t:'b',x:875,y:123,w:138,h:46,c:GR,a:'Engineering standards',as:'Eng. standards',b:'Standards · Wiki',i:'What agents in the development zone follow: 11 engineering standards and the Engineering Wiki.'},
DSG:{t:'b',x:727,y:175,w:138,h:46,c:GR,a:'Req. · design',b:'With decision log',i:'Strategy and planning, requirements, functional design, technical design and decision records (Exception, Design Change, Open Item). Keeps the reasons behind each decision.'},
REG:{t:'b',x:875,y:175,w:138,h:46,c:GR,a:'Registry',b:'Tools · dev Skills',i:'Registry of Tools and of Skills for development and operations, with action class, owner and version. Skills for field work are not kept here; they are the business baseline.'},
OPS:{t:'b',x:801,y:221,w:286,h:34,c:GR,a:'Ops · Runbook, Incident, Feedback',one:1,i:c('operations/')+' holds the operations documents. Incidents and field feedback are recorded here and registered as source material for the next initiative.'},
PTR:{t:'p',x:801,y:269,w:306,h:26,c:GR,a:'Release tag · mirror build · pointers',i:'Each merge adds a '+c('sot-YYYY.MM.DD.n')+' tag, and only changed files are built into the mirror. If hashes match, the SoT, Canonical and RAG pointers are set in one record; unchanged ones keep their previous value. Rollback works the same way.'},
CP:{t:'o',x:801,y:393.5,w:306,h:205,c:NE,a:'Copies and sources',b:'',l:1,i:'Where agents actually read and write, only through an MCP Gateway. The upper four are service copies; the lower two are source systems.'},
CAN:{t:'b',x:725,y:335,w:142,h:44,c:VI,a:'Canonical',b:'value, source',i:'Values that must have a single answer, such as numbers, deadlines and codes. Key: product, standard version, attribute.'},
MIR:{t:'b',x:877,y:335,w:142,h:44,c:GR,a:'RDB mirror',b:'All in-force versions',i:'Read-only copy of in-force documents with their effective periods. Field agents load the business baseline from here as Skills.'},
CACHE:{t:'b',x:877,y:391,w:142,h:44,c:GR,a:'Memory cache',b:'Frequent docs, values',i:'Holds frequently read baseline documents and values for fast response. Cleared as soon as a pointer changes; otherwise agents would keep answering with old rules after a deployment or rollback.'},
CON:{t:'b',x:725,y:468,w:142,h:44,c:NE,a:'As-of record',b:'Start date',i:'Finds the case and its start date to select the standard in effect at that time. Queried before the baseline and values, because answers depend on that date. Metrics and scores are also read here.'},
RAG:{t:'b',x:725,y:391,w:142,h:44,c:MG,a:'RAG index',b:'terms, manuals',i:'For citing and quoting original text only. Re-indexed only when source material changes. For numbers and judgments, Canonical and the business baseline take precedence.'},
BIZ:{t:'b',x:877,y:468,w:142,h:44,c:NE,a:'Business systems',b:'Apply · record · send',i:'Order system, call records, document repository and notice delivery. Registration and sending happen here as well as lookup, only through registered business Tools.'},
Assay:{t:'j',x:801,y:538,w:232,h:60,c:RD,a:'Assay',b:'decides for all zones',i:'The control layer for AI agents. Decides every call for each zone’s MCP Gateway: checks identity, scope and action, returns Allow, Needs approval or Block, and writes the audit log. No initiative can turn its rules off.'},
RQA:{t:'a',x:189,y:113.2,w:106,h:73.8,c:INK,a:'Requirements Definition',as:'Requirements',i:'Works with the business to define requirements and acceptance cases. Responsible for the Requirement document. Has its own harness and Guardrail.'},
FDA:{t:'a',x:305,y:113.2,w:106,h:73.8,c:INK,a:'Functional Design',as:'Functional',i:'Creates the Composition, Scenario, data model, Knowledge Source, evaluation cases and Prototype candidates, working with the solution designer.'},
CDA:{t:'a',x:479,y:113.2,w:220,h:73.8,c:INK,a:'Coding agent',i:'Writes technical specs, the build plan and code, and fixes them until tests pass. Works in isolation and uses the Development MCP Gateway only for outside systems. Cannot change acceptance tests. The solution designer finalizes.'},
SP:{t:'b',x:73,y:209.1,w:102,h:54.1,c:RD,a:'Strategy & planning',as:'Strategy',b:'Initiative',i:'Submits initiative candidates and obtains Initiative approval.'},
REQ:{t:'b',x:189,y:209.1,w:102,h:54.1,c:RD,a:'Requirements',as:'Requirement',b:'Rationale',i:'What must be met, and on what basis. The baseline item to change is written in target.'},
FD:{t:'b',x:305,y:209.1,w:102,h:54.1,c:RD,a:'Functional design',as:'Functional',b:'6 documents',i:'Composition, Scenario, data model, Knowledge Source, evaluation criteria, Prototype.'},
TD:{t:'b',x:421,y:209.1,w:102,h:54.1,c:RD,a:'Technical design',as:'Technical',b:'6 specs',i:'Behavior Spec, Agent Spec and others. An Agent Spec lists its Skills by baseline step number.'},
DEV:{t:'b',x:537,y:209.1,w:102,h:54.1,c:RD,a:'Development',b:'Baseline draft',i:'Code, build, evaluation and the draft of the new baseline version are all made on the same branch.'},
G1:{t:'p',x:131,y:262,w:80,h:29.5,c:RD,a:'Initiative approval',as:'Initiative',g:1,i:'The initiative approver decides whether to proceed.'},
G2:{t:'p',x:319,y:262,w:80,h:29.5,c:RD,a:'Business confirmation',as:'Business',g:1,i:'The business owner confirms requirements and functional design.'},
G3:{t:'p',x:405,y:262,w:80,h:29.5,c:RD,a:'Implementation approval',as:'Implement.',g:1,i:'The implementation approver authorizes technical design and development to start.'},
DPR:{t:'b',x:524,y:285.4,w:128,h:54.1,c:RD,a:'Deployment PR',b:'CI · eval passed',gd:1,i:'Approved by the business owner and the baseline owner. Merged only if every field agent that uses the changed baseline as a Skill passes its evaluation.'},
PM:{t:'a',x:74,y:368,w:108,h:93.5,c:INK,a:'Workflow Management',as:'Workflow',o:1,i:'Orchestrator of the development zone. Reads the overall State, opens branches, and calls the agent and Skill for the next task. It has no authority to approve or to change State.'},
WKA:{t:'a',x:214,y:376.4,w:112,h:73.8,c:INK,a:'Wiki Curation',i:'Organizes business and engineering knowledge from source material and records, and submits Wiki revisions with a source paragraph for each item.'},
WK:{t:'b',x:368,y:376.4,w:124,h:54.1,c:BL,a:'Wiki revision',b:'wiki/ branch',i:'Written on a wiki/ branch, separate from change items.'},
WPR:{t:'b',x:524,y:376.4,w:128,h:54.1,c:BL,a:'Wiki PR',b:'Subject owner',gd:1,i:'Merged to main once approved: business knowledge by the subject owner, engineering knowledge by the solution designer.'},
SRC:{t:'b',st:1,x:74,y:510,w:108,h:54.1,c:NE,a:'Source material',as:'Sources',b:'+ ops records',i:'Meeting minutes, standards and manuals, plus Incidents and Feedback from operations. Registered as received, with an ID on every paragraph.'},
NRM:{t:'b',x:246,y:510,w:180,h:54.1,c:VI,a:'Values · indexing',b:'Extract · parse text',i:'Values are extracted from source text, price lists and standard codes, their conditions are fixed, and they enter Canonical once the baseline owner and the business approve. Original text is parsed into the RAG index.'},
GW1:{t:'m',x:504,y:510,w:228,h:84,c:RD,a:'Development MCP Gateway',ls:['Git · CI · standards','Metadata · dev DB (read) · PRs'],i:'Tool access for every development agent: Git, CI, standards, metadata and dev/test DBs (read-only, synthetic or masked data). Writes only to the agent’s own branch. No customer data or production systems.'},
AG:{t:'o',x:1180,y:255,w:384,h:358,c:INK,a:'Assigned agent',b:'selected one, expanded',l:1,i:'Each action has its own agent. The structure is the same; the baseline loaded as Skills and the Tools differ. Defined by an Agent Spec, and only versions that pass evaluation go live.'},
HAR:{t:'o',x:1180,y:269,w:368,h:314,c:BL,a:'Harness',b:'one per agent',l:1,i:'The runtime around the model that keeps its work on track: Skills, context, Tool call order, Guardrails and limits. Whether a call is allowed is decided by Assay.'},
SKL:{t:'b',x:1186,y:181,w:336,h:62,c:GR,a:'Skill = baseline step',b:'Step: order · Norm: criteria · Term: words',hl:1,i:'Loads the step, its Norms and its Terms as one bundle, through the Field MCP Gateway. Example: call review within the quality check '+c('PD-012#S03')+', judged against '+c('N-031')+'. When the baseline changes, the next run uses the new version.'},
CTX:{t:'b',x:1099,y:252,w:162,h:52,c:BL,a:'Context',b:'Instr. · Skill · memory',i:'Combines the Instruction, the baseline loaded as a Skill, the Business Wiki and session memory within the token budget.'},
GI:{t:'b',x:1273,y:252,w:162,h:52,c:BL,a:'Guardrail: input',b:'Isolate text',gd:1,i:'Separates incoming text and documents from instructions so that commands inside them are not followed.'},
MOD:{t:'b',x:1186,y:318,w:336,h:52,c:BL,a:'Model',b:'Picks Tool · drafts answer',i:'Follows the Skill’s procedure to choose Tools and build the answer. Norms come before cases, and only values from Canonical are used.'},
ACT:{t:'b',x:1099,y:384,w:162,h:52,c:BL,a:'Tool calls',b:'Order · retry',i:'Every call goes out through the Field MCP Gateway and runs only after an Assay decision.'},
GO:{t:'b',x:1273,y:384,w:162,h:52,c:BL,a:'Guardrail: output',b:'Format · evidence',gd:1,i:'Checks format, evidence and personal data before anything goes out. On failure, reruns a set number of times only.'},
LIM:{t:'p',x:1273,y:131,w:162,h:28,c:BL,a:'Limits · hand-off',i:'If a limit is exceeded or confidence is low, hands off to a person with the reason and evidence.'},
A1:{t:'k',x:1052,y:61,w:120,h:32,c:INK,a:'Deadline notice',i:'Checks when the deadline notice is due and drafts it. Sending requires the advisor’s approval.'},
A2:{t:'k',x:1180,y:61,w:120,h:32,c:INK,a:'Meeting prep',i:'Gathers the customer’s records before a meeting.'},
A3:{t:'k',x:1308,y:61,w:120,h:32,c:INK,a:'Call review',i:''+c('PD-012#S03')+' call review run as a Skill: checks whether everything that must be said was said.'},
GW2:{t:'m',x:1115,y:510,w:254,h:84,c:RD,a:'Field MCP Gateway',ls:['Baseline · values · text','Records · history · send'],i:'Tool access for field agents. Connects sot.read, canonical.get, rag.search and business Tools for records, calls and sending. Scope is fixed by the authority delegated from the advisor and the as-of date.'},
ORC:{t:'a',x:1484,y:370,w:148,h:108.2,c:INK,a:'Task Routing',b:'Assign · merge results',o:1,i:'Orchestrator of the field zone. Calls the agent for the chosen action and collects the result, using the business process map to find the owner. It has its own harness, and calls to other agents also go through an Assay decision.'},
NBA:{t:'b',x:1484,y:185,w:158,h:88.6,c:MG,a:'Next Best Action',b:'Options · score · pick',hl:1,i:'Decides what to do for this customer now. An analytics model scores candidate actions; actions ruled out by the business baseline or customer consent are removed, and one is chosen. The choice determines which agent is called.'},
SIG:{t:'b',st:1,x:1654,y:120,w:148,h:56.6,c:NE,a:'Customer event',b:'Deadline · order · visit',i:'A change that calls for a next action, such as an approaching deadline, an order in progress or a scheduled meeting. Detected by rules and analytics models.'},
ADV:{t:'b',st:1,x:1654,y:370,w:148,h:150,c:INK,a:'Advisor',b:'Ask · review proposals',i:'The advisor asks an agent, or accepts or rejects a proposal an agent has made first.'},
APR:{t:'b',x:1390,y:510,w:160,h:60,c:INK,a:'Approval',b:'Advisor · team lead',gd:1,i:'Assay returns Needs approval for anything that reaches a customer or is hard to undo. The Field MCP Gateway holds the call and approval is obtained here. Once approved, it runs with the same input.'},
LOG:{t:'b',st:1,x:1652,y:688,w:152,h:71.3,c:NE,a:'Operations records',b:'Runs · metrics · audit',i:'Collects run history, metrics and audit logs from all three zones, including which baseline version and model produced each answer.'},
DET:{t:'b',x:1495,y:688,w:126,h:71.3,c:NE,a:'Detection',b:'Rule-based',i:'Detects with rules, not a model. Depending on the deviation, it only records the event or passes it on.'},
OOR:{t:'a',x:1344,y:688,w:132,h:108.2,c:INK,a:'Ops Routing',b:'Triage · assign',o:1,i:'Orchestrator of the operations zone. Sorts detected cases into business or system problems and calls the right agent. If both are involved, calls both and combines the results.'},
BOP:{t:'a',x:1150,y:638,w:204,h:92,c:INK,a:'Business Ops',b:'Metrics · issues · feedback',i:'Finds causes in business metrics and field feedback. If the baseline does not fit the field, proposes an initiative to revise it. Read-only access.'},
IOP:{t:'a',x:1150,y:738,w:204,h:92,c:INK,a:'IT Ops',b:'Faults · speed · cost',i:'Finds the cause of incidents in logs and deployment history, and proposes a rollback, a hotfix or an approved Runbook. Read-only access.'},
GW3:{t:'m',x:710,y:617,w:620,h:54,c:RD,a:'Operations MCP Gateway',wd:1,ls:['Logs · metrics · deployments','Register proposals','Run approved actions'],i:'Tool access for operations agents. Logs, metrics, deployment history, the baseline and Runbooks are read-only; the only write is registering proposals. Branches and PRs belong to Workflow Management. Runbook runs and rollbacks need human approval.'},
BPR:{t:'b',x:932,y:684,w:166,h:54,c:NE,a:'Business proposal',b:'Initiative · revision',i:'An initiative candidate with supporting records. The business baseline changes only through the development zone.'},
IPR:{t:'b',x:932,y:752,w:166,h:54,c:NE,a:'Remediation',b:'Runbook·rollback·hotfix',i:'One of: run an approved Runbook, roll back to the previous build, or request a hotfix, with its impact.'},
DEC:{t:'b',x:745,y:718,w:132,h:72,c:INK,a:'People decide',b:'Business · ops mgr',gd:1,i:'The business owner decides business matters and the operations manager decides system matters. Rollback is approved by the business owner and the affected baseline owners. Agents never act on their own.'},
INC:{t:'b',x:250,y:718,w:176,h:59,c:NE,a:'Incident · Feedback',b:'Cause and result',i:'Records incidents and field feedback and registers them as source material. They become the basis for the next initiative and evaluation cases.'},
RUN:{t:'b',x:545,y:718,w:168,h:59,c:NE,a:'Run action',b:'Runbook · 3 pointers',i:'Runs an approved Runbook, or deploys the previous build and sets the three pointers back together. The result is kept in a rollback Release or an Incident.'}};
const E={
'DAG-GW1':['M595 113H603V466',0],'GW1-Assay':['M618 522H683',2],'Assay-GW1':['M685 541H620',2],'GW1-CP':['M618 482H646',0],
'GW2-Assay':['M988 522H919',2],'Assay-GW2':['M917 541H986',2],'GW2-CP':['M988 474H956',0],'CP-GW2':['M954 488H986',0],
'GW3-Assay':['M790 590V571',2],'Assay-GW3':['M812 568V587.5',2],
'ACT-GW2':['M1085 410V466',0],'GW2-ACT':['M1113 468V412',0],'GW2-SKL':['M1007 468V181H1016',0],
'GW2-APR':['M1242 499H1308',2],'APR-GW2':['M1310 521H1244',2],
'SRC-PM':['M74 482.9V417',4],'PM-SP':['M74 309V238.6',2],'PM-WKA':['M128 376.4H156',1],
'PM-AGS':['M34 321.3V278H13V58H479V73.8',6],'PM-RQA':['M189 58V73.8',6],'PM-FDA':['M305 58V73.8',6],
'RQA-REQ':['M189 150.1V179.6',1],'FDA-FD':['M305 150.1V179.6',1],'CDA-TD':['M421 150.1V179.6',1],'CDA-DEV':['M537 150.1V179.6',1],
'SP-REQ':['M124 209.1H136',2],'REQ-FD':['M240 209.1H252',2],'FD-TD':['M356 209.1H368',2],'TD-DEV':['M472 209.1H484',2],'DEV-DPR':['M537 236.2V255.8',2],
'DPR-SOT':['M588 285.4H641V222H646',2],'WKA-WK':['M270 376.4H304',1],'WK-WPR':['M430 376.4H458',1],'WPR-SOT':['M588 376.4H634V237H646',1],
'SRC-NRM':['M128 510H154',3],'NRM-CAN':['M336 502H356V432H641V335H652',3],'NRM-RAG':['M336 518H368V446H634V391H652',5],
'SOT-PTR':['M801 246V254',0],'PTR-MIR':['M877 282V310.5',0],'MIR-CACHE':['M877 357V366.5',0],
'SIG-NBA':['M1580 130H1572V166H1565',4],'ADV-NBA':['M1580 320H1572V204H1565',0],'NBA-ORC':['M1484 229.3V300.5',0],
'ORC-AS':['M1410 336H1394V61H1370',6],'ORC-GI':['M1410 352H1382V252H1356',0],
'GI-CTX':['M1192 252H1182.5',1],'SKL-CTX':['M1099 212V223.5',1],'CTX-MOD':['M1099 278V289.5',1],'MOD-ACT':['M1099 344V355.5',1],'MOD-GO':['M1273 344V355.5',1],
'GO-ORC':['M1354 384H1408',0],'ORC-ADV':['M1558 390H1578',0],'ORC-NBA':['M1524 303V231.5',4],
'Z2-LOG':['M1652 568.6V650',4],'LOG-DET':['M1576 688H1560',4],'DET-OOR':['M1432 688H1412',4],
'OOR-BOP':['M1278 664H1268V638H1254',6],'OOR-IOP':['M1278 712H1268V738H1254',6],
'OAG-GW3':['M1042 617H1022',0],'BOP-BPR':['M1048 670H1017',4],'IOP-IPR':['M1048 752H1017',4],
'BPR-DEC':['M849 684H830V706H813',2],'IPR-DEC':['M849 752H830V730H813',2],
'DEC-GW3':['M745 682V646',2],'GW3-RUN':['M545 644V686.5',2],
'DEC-INC':['M745 754V777H250V749.5',4],'RUN-INC':['M461 718H340',4],'INC-SRC':['M162 718H60V539',4]};
const STATIC=['PM-AGS','PM-RQA','PM-FDA','ORC-AS','OOR-BOP','OOR-IOP'];
const q=t=>`<q class="kq">${t}</q>`;
const SC=[
{z:'',n:'Full',f:INK,o:'Field agents run the Unified SoT merged in development as Skills, and problems found in operations become source material again. No agent directs all three zones; the Unified SoT and records connect them.',st:[
[['SRC-PM','PM-SP'],['SRC','PM','SP'],'Starts from source material','Meeting minutes arrive: extend the deadline notice deadline from 30 to 45 days. The Workflow Management agent opens a change branch.'],
[['SP-REQ','REQ-FD','FD-TD','TD-DEV'],['RQA','FDA','CDA','REQ','FD','TD','DEV'],'Agents build','From requirements to development, the assigned agent does the work at each stage and a person approves at every gate.'],
[['DEV-DPR','DPR-SOT'],['DPR','SOT','BASE'],'The baseline changes','After passing evaluation and Deployment approval, the change is merged to main. The deadline notice norm becomes '+c('N-045@2')+'.'],
[['SOT-PTR','PTR-MIR','MIR-CACHE'],['PTR','MIR','CACHE','CAN','RAG'],'Goes live','A tag is added, the mirror is built, the three pointers switch together and the cache is cleared.'],
[['SIG-NBA','NBA-ORC','ORC-AS','ORC-GI'],['SIG','NBA','ORC','A1','AG'],'Next action in the field','A customer near the end of the window is detected, a deadline notice is chosen, and the Deadline Notice agent is called.'],
[['CP-GW2','GW2-SKL','SKL-CTX','CTX-MOD'],['BASE','MIR','CACHE','GW2','SKL','CTX','MOD'],'Baseline runs as a Skill','The deadline notice step ('+c('PD-015#S02')+') and '+c('N-045@2')+' are loaded from the copies, and the notice is prepared on the 45-day rule. The agent itself needs no change.'],
[['Z2-LOG','LOG-DET','DET-OOR'],['LOG','DET','OOR'],'Operations monitors','Rules detect anomalies in run records and metrics and pass them to the assigned agent.'],
[['OOR-BOP','OAG-GW3','BOP-BPR','BPR-DEC'],['BOP','GW3','BPR','DEC'],'Propose and decide','Agents propose the cause and an improvement; a person decides.'],
[['DEC-INC','INC-SRC'],['INC','SRC'],'Back to source material','The result is registered as source material, where the next initiative begins.']]},
{z:'Development',n:'Change',f:RD,o:'The Workflow Management agent branches from main and calls each agent in turn. One change item runs from start to finish on one branch.',st:[
[['SRC-PM'],['SRC','PM'],'New source','Planning minutes '+c('SRC-021')+' are registered as received. Decision: deadline notice deadline from 30 to 45 days.'],
[['PM-SP'],['PM','SP','G1'],'Branch and Initiative approval','The Workflow Management agent opens the '+c('change/SRC-021-deadline-notice')+' branch. After Initiative approval it becomes '+c('INI-006')+'.'],
[['PM-AGS','PM-RQA','RQA-REQ','SP-REQ'],['RQA','REQ'],'Requirements Definition agent','Works with the business to write '+c('R-012')+'. Baseline item to change: '+c('N-045@1')+'.'],
[['PM-AGS','PM-FDA','FDA-FD','REQ-FD'],['FDA','FD','G2','G3'],'Functional Design agent','Creates and compares functional design candidates, then moves on after Business confirmation and Implementation approval.'],
[['PM-AGS','CDA-TD','FD-TD'],['CDA','TD'],'Technical design','The Coding agent writes the specifications and the solution designer finalizes them. The Agent Spec lists Skills by baseline step number.'],
[['DAG-GW1','GW1-Assay','Assay-GW1','GW1-CP'],['CDA','GW1','Assay','MIR'],'Development MCP Gateway','Reading standards and writing to Git go through the Development MCP Gateway. Assay decides on every call and allows writes only to the agent’s own branch.',1],
[['CDA-DEV','TD-DEV'],['CDA','DEV'],'Development and baseline draft','Code is written and tested in an isolated environment. The Baseline Update Skill drafts the new baseline version '+c('N-045@2')+'.'],
[['SRC-NRM'],['NRM'],'Values are canonicalized','The 45-day value receives canonicalization approval and waits. The norm does not state the value; it references Canonical.'],
[['DEV-DPR'],['DPR'],'Evaluation and Deployment approval',c('N-045')+' is used as a Skill by field agents, which are re-evaluated on the new version. If they pass, the business owner and the baseline owner approve.'],
[['NRM-CAN','DPR-SOT'],['CAN','SOT','BASE'],'Merge after deployment','A Canonical release is created with the 45-day value, the build is deployed, and that commit is merged to main. '+c('N-045@2')+' becomes Effective and '+c('N-045@1')+' Superseded.'],
[['SOT-PTR','PTR-MIR','MIR-CACHE'],['PTR','MIR','CACHE','CAN','RAG'],'Switch the three pointers',c('sot-2026.12.09.1')+' is the tag used to build the mirror. Once hashes match, the three pointers switch together and the cache is cleared. Field agents’ Skills change at this moment.']]},
{z:'Development',n:'Wiki',f:BL,o:'Background knowledge and practical tips are organized on a wiki/ branch, separate from change items. When both come from the same source material, the Wiki is merged first.',st:[
[['SRC-PM'],['SRC','PM'],'Triage source material','The Workflow Management agent classifies '+c('SRC-021')+' as both a change item and a Wiki update.'],
[['PM-WKA'],['WKA'],'Call the Wiki Curation agent',c('wiki/SRC-021')+' is opened as a branch, and the Wiki Curation agent is called.'],
[['WKA-WK'],['WK'],'Draft the revision','The background to the deadline notice is written up as '+c('W-041')+', citing source paragraph '+c('SRC-021@1#p12-P4')+'.'],
[['WK-WPR'],['WPR'],'PR and business approval','CI verifies citations and reruns the evaluation questions of affected agents. The subject owner approves.'],
[['WPR-SOT'],['SOT','WIKI'],'Merge to main',c('W-041@1')+' enters the Business Wiki.'],
[['SRC-NRM','NRM-RAG'],['NRM','RAG'],'Original text goes to RAG','New source material is parsed and re-indexed in the RAG index.'],
[['SOT-PTR','PTR-MIR','MIR-CACHE'],['PTR','MIR','CACHE'],'Update the mirror','After the tag and mirror build, it is read from the next query on.']]},
{z:'Field',n:'Question',f:GR,o:'An agent is chosen for the advisor’s question; it loads the business baseline as a Skill and answers.',st:[
[['ADV-NBA'],['ADV','NBA'],'Advisor asks a question',q('When should I send this customer’s deadline notice?')+' The task is clear, so the question is answered without scoring.'],
[['NBA-ORC'],['ORC'],'Orchestrator assigns','It finds the deadline notice step in the business process map and selects the agent that uses that step as a Skill.'],
[['ORC-AS','ORC-GI'],['A1','AG','GI'],'Call the Deadline Notice agent','The harness receives the request. The Guardrail separates the text of the question from instructions.'],
[['GW2-Assay','Assay-GW2','GW2-CP','CP-GW2'],['GW2','Assay','CON'],'Check the standard in effect','With an Allow from Assay, the Field MCP Gateway gets the case and its start date from the data warehouse. These fix the standard in effect at that time, which bounds the search for baseline, values and original text.',1],
[['GW2-CP','CP-GW2','GW2-SKL','SKL-CTX','GI-CTX'],['BASE','MIR','CACHE','GW2','SKL','CTX'],'Load baseline as a Skill','The deadline notice step ('+c('PD-015#S02')+'), norm '+c('N-045@2')+' and the Terms are loaded into context through the Field MCP Gateway, from the cache if present, otherwise from the mirror.'],
[['CTX-MOD','MOD-ACT','ACT-GW2','GW2-Assay','Assay-GW2'],['MOD','ACT','GW2','Assay'],'Field MCP Gateway and decision','When the model calls a Tool under the Skill’s procedure, the Field MCP Gateway asks Assay for a decision. It is a lookup, so it is allowed.',1],
[['GW2-CP','CP-GW2'],['GW2','CAN'],'Look up the value',c('canonical.get')+' returns the 45-day deadline notice deadline and its source paragraph.',1],
[['GW2-CP','CP-GW2'],['GW2','RAG'],'Check the original text','If needed, '+c('rag.search')+' finds the original clause in the source text.',1],
[['GW2-ACT','MOD-GO'],['MOD','GO'],'Answer and output check','The answer is built from the results, and the Guardrail checks each claim against the original text.'],
[['GO-ORC','ORC-ADV'],['ORC','ADV'],'Answer',q('Send it at least 45 days before the window closes.')+' Standard version, effective date and source '+c('N-045@2')+' are attached.'],
[['ORC-NBA'],['NBA'],'Leads to the next action','When the question is answered, the result feeds the next decision. Example: prepare a draft notice.']]},
{z:'Field',n:'Next Best Action',f:MG,o:'For each customer, the next thing to do is decided, and a different agent is called depending on the action. Each result feeds the next decision.',st:[
[['SIG-NBA'],['SIG','NBA'],'Detect customer event','A deadline is coming up for a customer, and a meeting is scheduled for the same day.'],
[[],['NBA','CON'],'Candidates and scores','An analytics model scores the candidate actions: deadline notice, meeting prep, plan review.'],
[[],['NBA','BASE'],'Remove disallowed actions','Filtered by baseline norms and customer consent. The check is rule-based; an action that violates a norm is dropped however high its score.'],
[['NBA-ORC'],['NBA','ORC'],'Choose the action','Deadline notice first, meeting prep next. The reason for the choice is passed along.'],
[['ORC-AS'],['ORC','A1'],'Notice: Deadline Notice agent','Loads the notice step as a Skill and drafts the notice.'],
[['ORC-AS'],['ORC','A2'],'Meeting: Meeting Prep agent','A different action means a different agent and Skill. It gathers records into a meeting brief.'],
[['ORC-ADV'],['ORC','ADV'],'Propose to the advisor','Shows the task, the reason and the prepared material together. The advisor decides whether to accept.'],
[['ORC-NBA'],['NBA'],'Decide again on the result','Acceptance, rejection and customer response feed the next decision. If the meeting leads to an order, call review comes next.'],
[['ORC-AS'],['ORC','A3'],'Order: Call Review',c('PD-012#S03')+' call review is run as a Skill.'],
[['Z2-LOG'],['LOG'],'Results go to operations','Acceptance rates and outcomes accumulate as metrics, the basis for improving the scoring model and the business baseline.']]},
{z:'Field',n:'Approval',f:RD,o:'For anything that reaches a customer, Assay returns Needs approval and the Field MCP Gateway holds the call until a person approves. Calls outside the agent’s authority are blocked.',st:[
[['ORC-GI','GI-CTX','CTX-MOD'],['ORC','A1','AG','GI','CTX','MOD'],'Draft notice',q('Send this customer the deadline notice')+' agent writes the draft. Drafting is autonomous.'],
[['MOD-ACT','ACT-GW2','GW2-Assay'],['ACT','GW2','Assay'],'Decision: Needs approval','Sending reaches a customer, so human approval is required.',2],
[['Assay-GW2','GW2-APR'],['GW2','APR'],'A person reviews','The reviewer checks the text, the recipient and the evidence, then approves or returns it. If the deadline passes, it is not sent and goes to the person in charge.',2],
[['APR-GW2','GW2-CP'],['GW2','BIZ'],'Run with the same input','Sent exactly as approved. If the text is edited, a new decision is made.',1],
[['ACT-GW2','GW2-Assay'],['ACT','GW2','Assay'],'Call outside authority','An attempt to read another advisor’s customer record is blocked. Even if the model misjudges, the call never reaches the Tool.',3],
[['Assay-GW2','GW2-ACT','MOD-GO','GO-ORC','ORC-ADV'],['MOD','GO','ORC','ADV'],'Reason and next step','The answer states why it was blocked and what to do next.'],
[['Z2-LOG'],['LOG'],'Record','The request, approver, decision and result are kept in the audit log.']]},
{z:'Operations',n:'Business',f:MG,o:'Business problems are found in metrics and field feedback and carried through to a baseline revision.',st:[
[['Z2-LOG'],['LOG'],'Records build up','Field agents’ run records, proposal acceptance rates and field feedback are collected.'],
[['LOG-DET'],['DET'],'Detection','A rule detects that rejections of deadline notice proposals exceed the threshold.'],
[['DET-OOR'],['OOR'],'Orchestrator triages','There is no system error, so it is treated as a business problem and the Business Operations agent is called.'],
[['OOR-BOP','OAG-GW3','GW3-Assay','Assay-GW3'],['BOP','GW3','Assay','CON'],'Find the cause','Through the Operations MCP Gateway, with read-only access, it compares metrics, rejection reasons and the baseline version applied.',1],
[['BOP-BPR'],['BPR'],'Propose improvement','It concludes that the notice timing rule does not fit the field and proposes an initiative to revise the norm, with evidence. The proposal is registered through the Operations MCP Gateway.'],
[['BPR-DEC'],['DEC'],'Business decides','The business owner decides whether to submit it as an initiative candidate.'],
[['DEC-INC','INC-SRC'],['INC','SRC'],'Register as source','Recorded as Feedback and registered as source material.'],
[['SRC-PM','PM-SP'],['PM','SP'],'On to development','The business baseline changes only through the development zone. When it changes, field agents’ Skills change with it.']]},
{z:'Operations',n:'IT',f:NE,o:'Detects an incident, finds the cause and carries out only the action a person has chosen.',st:[
[['Z2-LOG','LOG-DET'],['LOG','DET'],'Detect incident','Timeouts in the call lookup Tool exceed the threshold.'],
[['DET-OOR','OOR-IOP'],['OOR','IOP'],'Call the IT Operations agent','Classified as a system problem that began right after a deployment. In the field, the team lead checks calls directly.'],
[['OAG-GW3','GW3-Assay','Assay-GW3'],['IOP','GW3','Assay'],'Find the cause','It reads logs and deployment history through the Operations MCP Gateway with read-only access. The cause is a connection setting in the latest deployment.',1],
[['IOP-IPR'],['IPR'],'Remediation','Proposes rolling back to the previous build, or a hotfix, with the impact of each.'],
[['IPR-DEC'],['DEC','Assay'],'People decide','The approvers authorize the rollback. If urgent, the operations manager first blocks only that agent’s calls.',3],
[['DEC-GW3','GW3-RUN'],['GW3','RUN'],'Execute','The Operations MCP Gateway passes only approved actions. The previous build is deployed and the business baseline stays as it is.'],
[['RUN-INC','INC-SRC'],['INC','SRC'],'Incident record','The cause and action are recorded and registered as source material. A case to prevent recurrence is added to the evaluation.']]},
{z:'Operations',n:'Rollback',f:VI,o:'For when the baseline itself was changed incorrectly. The previous content is merged as a new version and the three pointers switch together.',st:[
[['Z2-LOG','LOG-DET','DET-OOR'],['LOG','DET','OOR'],'Problem found',c('N-045@2')+' was scoped to annual plans only, contrary to the requirement, so the notice deadline differs by plan.'],
[['OOR-BOP','OOR-IOP'],['BOP','IOP'],'Both agents together','Business and system are both involved, so both agents are called. The audit log identifies the faulty release '+c('sot-2026.12.09.1')+' and the answers given under it.'],
[['IOP-IPR','IPR-DEC'],['IPR','DEC'],'Rollback approval','The business owner and the baseline owner decide to reverse the business baseline as well.'],
[['DEC-GW3','GW3-RUN'],['GW3','RUN'],'Deploy the previous build','A new Canonical release is made with the 30-day value, and rollback Release '+c('REL-2026-12-02')+' deploys the previous build.'],
[[],['PM','DPR','SOT','BASE'],'Old content, new version',c('revert/REL-2026-12-01')+' is the branch on which '+c('N-045@3')+' is created and merged. Files are not reverted with git revert.'],
[['SOT-PTR','PTR-MIR','MIR-CACHE'],['PTR','MIR','CACHE','CAN','RAG'],'Three pointers together','Once the hashes of the new tag '+c('sot-2026.12.09.2')+' match, the three pointers switch together and the cache is cleared. If anything fails, nothing changes.'],
[['CP-GW2','GW2-SKL'],['GW2','SKL','AG'],'Field back on the old rule','Without any change to the agents, the 30-day rule applies from the next run.'],
[['RUN-INC','INC-SRC'],['INC','SRC'],'Recheck and record','The business rechecks the answers given under the faulty release and records the result in an Incident.']]}];
const FC={0:GR,1:BL,2:RD,3:VI,4:NE,5:MG,6:INK};
host.className='kpl';
const GS=[...new Set(SC.map(s=>s.z))];
host.innerHTML=`<div class="kpbar"><div class="kptab" role="group" aria-label="Scenarios">${GS.map(z=>`<span class="kpz">${z?`<i>${{Development:'Dev',Operations:'Ops'}[z]||z}</i>`:''}${SC.map((s,i)=>s.z===z?`<button type="button" data-i="${i}" aria-pressed="${i===0}">${s.n}</button>`:'').join('')}</span>`).join('')}</div><div class="kpctl"><button type="button" data-a="play">Play</button><button type="button" data-a="prev">Back</button><button type="button" data-a="next">Next</button><button type="button" data-a="first">Reset</button><button type="button" data-a="fs" aria-pressed="false">Full screen</button></div></div>
<div class="kpd" aria-live="polite"><div class="kpnw"><b class="kpn"></b><span class="kpc2"></span><span class="kpg"><i></i></span></div><h4></h4><p></p></div><div class="kpsv"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Runtime architecture: development, field and operations zones, with the Unified SoT, service copies and Assay in the middle"></svg></div>
<div class="kplg" aria-label="Line legend">${[[RD,'Approval · decision'],[GR,'Service · lookup'],[VI,'Canonical'],[MG,'RAG'],[BL,'Wiki · harness'],[NE,'Record'],[INK,'Agent assignment',1]].map(([cc,s,d])=>`<span><i style="border-top:3px ${d?'dashed':'solid'} ${cc}"></i>${s}</span>`).join('')}<span><b>Start</b>Where a zone begins</span></div>`;
const $=s=>host.querySelector(s),sv=$('svg'),box=$('.kpsv'),pd=$('.kpd'),dn=$('.kpn'),c2=$('.kpc2'),dt=$('.kpd h4'),dd=$('.kpd p'),pg=$('.kpg i'),pb=$('[data-a=play]'),fsb=$('[data-a=fs]');
let act='A1',sc=0,ix=-1,pick=null,tm=null,anim=null;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tx=(x,y,s,cl,an)=>`<text x="${x}" y="${y}" text-anchor="${an||'middle'}" dominant-baseline="central" class="${cl}">${s}</text>`;
const MC=document.createElement('canvas').getContext('2d');const FS=(s,w,px,v,wt)=>{MC.font=wt+' '+px+'px Pretendard,system-ui,sans-serif';const m=MC.measureText(s).width;return m>w?` style="font-size:calc(var(${v})*${Math.max(.84,w/m).toFixed(3)})"`:''};
const tf=(x,y,s,cl,w)=>tx(x,y,s,cl+'"'+(cl==='ns'?FS(s,w,15.9,'--gs',400):FS(s,w,cl==='nn'?18:15.9,cl==='nn'?'--gm':'--gs',700))+' data-f="1');
const mk=f=>`url(#rm${f})`;
const strip=(x,y,w)=>`<rect class="hs" x="${x-w/2+6}" y="${y}" width="${w-12}" height="27" rx="7"/>${tx(x,y+14,w>160?'Harness · Guardrail':'Harness','hst')}`;
function node(k,n){const{t,x,y,w,h,c:col,b}=n,a=n.as||n.a,L=x-w/2,T=y-h/2;
const g=(cl,s)=>`<g class="nd ${cl}" data-k="${k}" tabindex="0" role="button" aria-label="${n.a} description"><rect class="bx" x="${L}" y="${T}" width="${w}" height="${h}" rx="${t==='p'?13:t==='o'||t==='z'?12:9}" style="stroke:${col}"/>${s}</g>`;
if(t==='z')return g('zn',`<text x="${L+(k==='Z3'?78:14)}" y="${T+22}" dominant-baseline="central" class="zt">${a}<tspan class="zs" dx="12">${b}</tspan></text>`);
if(k==='CP')return g('ou',tx(L+12,T+12,'Service copies','nn','start')+`<line class="cpl" x1="${L+8}" x2="${L+w-8}" y1="${T+130}" y2="${T+130}"/>`+tx(L+12,T+141.5,'Source systems','nn','start'));
if(t==='k'){const B=T+h;return`<g class="nd tb" data-k="${k}" tabindex="0" role="button" aria-label="${n.a} agent description"><path class="bx" d="M${L} ${B-1}V${T+9}q0-9 9-9H${L+w-9}q9 0 9 9V${B-1}" style="stroke:${col}"/><line class="tc" x1="${L+1.4}" x2="${L+w-1.4}" y1="${B-.5}" y2="${B-.5}"/>${tf(x,y,a,'nn',w-10)}</g>`}
if(t==='o')return g('ou',`<text x="${n.l?L+12:x}" y="${T+19}" text-anchor="${n.l?'start':'middle'}" dominant-baseline="central" class="nn">${a}<tspan class="ns" dx="8">${b}</tspan></text>`);
if(t==='p')return g(n.g?'gd':'',tf(x,y,a,'ps',w-10));
if(t==='a'){const s=T+h-34,o=n.o;return g('ag',tf(x,T+(o?b?28:35:b?19:20),a,'nn',w-8)+(b?tf(x,T+(o?52:43),b,'ns',w-8):'')+strip(x,s,w)+(o?`<rect class="ob" x="${x-59}" y="${T-13}" width="118" height="26" rx="13"/>${tx(x,T+1,'Orchestrator','obt')}`:''))}
if(t==='m')return g('gw',tf(x,T+(n.wd?17:19),a,'nn',w-10)+(n.wd?tx(x,T+39,n.ls.join('<tspan class="gs" dx="12">|</tspan><tspan dx="12"> </tspan>'),'ns'):n.ls.map((s,i)=>tf(x,T+45+i*22,s,'ns',w-8)).join('')));
if(t==='j')return g('',`<text x="${x}" y="${T+16}" text-anchor="middle" dominant-baseline="central" class="nn">${a}<tspan class="ns" dx="8">${b}</tspan></text>`+[['Allow',L+9,48,GR],['Needs approval',L+62,114,RD],['Block',L+181,44,MG]].map(([s,l,ww,cc],i)=>`<g class="jd" data-j="${i+1}" style="--jc:${cc}"><rect x="${l}" y="${T+30}" width="${ww}" height="24" rx="12"/>${tf(l+ww/2,T+43,s,'js',ww-12)}</g>`).join(''));
if(n.one)return g('',tx(x,y,a,'ps'));
const sb=n.st?`<rect class="sb" x="${L-5}" y="${T-16}" width="48" height="22" rx="6"/>${tx(L+19,T-4.5,'Start','sbt')}`:'';
return g((n.gd?'gd':'')+(n.hl?' hl':''),sb+tf(x,y-11,a,'nn',w-8)+tf(x,y+(h<50?11:13),b,'ns',w-8))}
function draw(){let s=`<defs>${Object.entries({...FC,i:INK}).map(([k,col])=>`<marker id="rm${k}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="${col}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></marker>`).join('')}</defs>`;
const O=['z','o'];
O.forEach(t=>Object.entries(N).forEach(([k,n])=>{if(n.t===t)s+=node(k,n)}));
s+=`<rect class="brb" x="14" y="174" width="582" height="70" rx="12"/><rect class="agb" x="129" y="67" width="466" height="90" rx="12"/><rect class="agb" x="1042" y="587" width="216" height="202" rx="12"/>${tx(86,296,'change/ branch','brt','start')}`;
Object.entries(E).forEach(([k,[d,f]])=>{s+=`<path class="ed${STATIC.includes(k)?' sx':''}" data-k="${k}" data-f="${f}" d="${d}" style="--fc:${FC[f]}" marker-end="${mk(f)}"/>`});
Object.entries(N).forEach(([k,n])=>{if(!O.includes(n.t))s+=node(k,n)});
s+='<circle class="dot" r="6.5" cx="-999" cy="-999"/>';sv.innerHTML=s}
function stopDot(){if(anim)cancelAnimationFrame(anim);anim=null;const d=sv.querySelector('.dot');if(d)d.setAttribute('cx',-999)}
const ZM=1.4,VW=W/ZM,VH=H/ZM,HOME={Development:[0,0],Field:[W-VW,0],Operations:[W-VW,H-VH]};let vb=[0,0,W,H],va=null,zs=-1,zp=null;
function bound(cur){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=(a,b,c2,d)=>{x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,c2);y1=Math.max(y1,d)};
cur[1].forEach(k=>{const n=N[k];if(n.t!=='z')add(n.x-n.w/2,n.y-n.h/2-(n.o||n.st?16:0),n.x+n.w/2,n.y+n.h/2)});
cur[0].forEach(k=>{const p=sv.querySelector(`.ed[data-k="${k}"]`);if(!p)return;let r;try{r=p.getBBox()}catch(e){return}if(r&&r.width+r.height)add(r.x,r.y,r.x+r.width,r.y+r.height)});if(x1<x0)return[0,0,W,H];return[x0-6,y0-3,x1+6,y1+3]}
function view(S,cur){if(!S.z||innerWidth<961){zs=-1;return[0,0,W,H]}
if(zs!==sc||!cur){zs=sc;zp=[...HOME[S.z]]}
if(cur){const[a,b,c2,d]=bound(cur);if(c2-a>VW||d-b>VH)return[0,0,W,H];
zp[0]=Math.max(0,Math.min(W-VW,c2>zp[0]+VW?c2-VW:a<zp[0]?a:zp[0]));zp[1]=Math.max(0,Math.min(H-VH,d>zp[1]+VH?d-VH:b<zp[1]?b:zp[1]))}
return[zp[0],zp[1],VW,VH]}
function cam(to){if(va)cancelAnimationFrame(va);va=null;const set=v=>{vb=v;sv.setAttribute('viewBox',v.map(q=>+q.toFixed(2)).join(' '))};
if(to.every((q,i)=>Math.abs(q-vb[i])<.5))return set(to);if(RM||!host.offsetParent)return set(to);
const fr=vb,t0=performance.now();const f=t=>{const r=Math.min(1,Math.max(0,(t-t0)/450)),e=1-Math.pow(1-r,3);set(fr.map((q,i)=>q+(to[i]-q)*e));va=r<1?requestAnimationFrame(f):null};va=requestAnimationFrame(f)}
function show(){const S=SC[sc],L=S.st.length,cur=ix<0?null:S.st[ix],used=new Set(S.st.flatMap(t=>t[0]));
pick=null;sv.querySelectorAll('.nd.pk').forEach(g=>g.classList.remove('pk'));
pd.style.setProperty('--kf',S.f);pd.classList.remove('fl');void pd.offsetWidth;pd.classList.add('fl');
pg.style.width=cur?`${(ix+1)/L*100}%`:'0%';dn.textContent=String(ix+1).padStart(2,'0');c2.textContent=cur?`${ix+1} / ${L}`:`${L} steps`;
dt.textContent=cur?cur[2]:S.z?S.z+' · '+S.n:'The three-zone cycle';dd.innerHTML=cur?cur[3]:S.o+' <span class="kpk">Press Play or Next to start · click a box for details</span>';
box.classList.toggle('run',!!cur);const un=new Set(S.st.flatMap(t=>t[1])),foc=!!S.z;
const past=new Set(cur?S.st.slice(0,ix).flatMap(t=>t[0]):[]),lit=new Set(cur?S.st.slice(0,ix+1).flatMap(t=>t[1]):[]);
sv.querySelectorAll('.ed').forEach(e=>{const k=e.dataset.k,on=!!cur&&cur[0].includes(k);e.classList.toggle('insc',!cur&&used.has(k));e.classList.toggle('cur',on);e.classList.toggle('past',!on&&past.has(k));e.classList.toggle('off',(foc||!!cur)&&!used.has(k));e.setAttribute('marker-end',mk(on?'i':e.dataset.f))});
sv.querySelectorAll('.nd').forEach(g=>{g.classList.toggle('lit',lit.has(g.dataset.k));g.classList.toggle('now',!!cur&&cur[1].includes(g.dataset.k));const n=N[g.dataset.k];g.classList.toggle('dz',foc&&n.t!=='z'&&!un.has(g.dataset.k)&&!(n.t==='o'&&(g.dataset.k==='SOT'||g.dataset.k==='CP'||un.has('MOD')||un.has('AG')||un.has('A1'))))});
sv.querySelectorAll('.jd').forEach(g=>g.classList.toggle('on',!!cur&&+g.dataset.j===cur[4]));
cam(view(S,cur));const tab=(cur&&['A1','A2','A3'].find(k=>cur[1].includes(k)))||(cur&&ix?act:'A1');act=tab;sv.querySelectorAll('.tb').forEach(g=>g.classList.toggle('act',g.dataset.k===tab));
stopDot();if(RM||!cur)return;
const ps=cur[0].map(k=>sv.querySelector(`.ed[data-k="${k}"]`)).filter(Boolean);if(!ps.length)return;
const dot=sv.querySelector('.dot'),Ls=ps.map(p=>p.getTotalLength()),T=Ls.reduce((a,b)=>a+b,0),t0=performance.now();
const f=t=>{const r=Math.min(1,(t-t0)/1100);let d=T*r,i=0;while(i<ps.length-1&&d>Ls[i]){d-=Ls[i];i++}const p=ps[i].getPointAtLength(Math.min(d,Ls[i]));dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);if(r<1)anim=requestAnimationFrame(f);else dot.setAttribute('cx',-999)};anim=requestAnimationFrame(f)}
function info(k){stop();if(pick===k){show();return}show();pick=k;const n=N[k];sv.querySelector(`.nd[data-k="${k}"]`).classList.add('pk');
pd.style.setProperty('--kf',n.c);dn.textContent='i';c2.textContent='Details';pg.style.width='0%';dt.textContent=n.a;dd.innerHTML=n.i}
function stop(){if(tm){clearInterval(tm);tm=null}pb.textContent='Play'}
function go(i){ix=Math.max(-1,Math.min(SC[sc].st.length-1,i));show()}
function play(){if(tm){stop();return}if(ix>=SC[sc].st.length-1)ix=-1;go(ix+1);pb.textContent='Pause';tm=setInterval(()=>{if(ix>=SC[sc].st.length-1||(!host.offsetParent&&!fsOn())){stop();return}go(ix+1)},3200)}
$('.kptab').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;stop();sc=+b.dataset.i;host.querySelectorAll('.kptab button').forEach(x=>x.setAttribute('aria-pressed',x===b));ix=-1;show()});
$('.kpctl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='fs')return fsToggle();if(a==='play')return play();stop();if(a==='prev')go(ix-1);else if(a==='next')go(ix+1);else go(-1)});
sv.addEventListener('click',e=>{const g=e.target.closest('.nd');if(g)info(g.dataset.k)});
sv.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest('.nd');if(g){e.preventDefault();e.stopPropagation();info(g.dataset.k)}});
const fsOn=()=>document.fullscreenElement===host;
function fsToggle(){if(fsOn()){document.exitFullscreen().catch(()=>{});return}if(host.requestFullscreen)host.requestFullscreen().catch(()=>{})}
document.addEventListener('fullscreenchange',()=>{const on=fsOn();host.classList.toggle('kfs',on);fsb.textContent=on?'Exit full screen':'Full screen';fsb.setAttribute('aria-pressed',on);fit()});
addEventListener('keydown',e=>{if(!fsOn())return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopImmediatePropagation();stop();go(ix+(e.key==='ArrowLeft'?-1:1))}else if(e.key===' '&&!e.target.closest('button,.nd')){e.preventDefault();e.stopImmediatePropagation();play()}},true);
function viewH(){const vv=window.visualViewport;return vv&&vv.height?vv.height:innerHeight}
function fit(){if(fsOn()){host.style.height='';return}
if(!host.offsetParent||innerWidth<961){host.style.height='';return}
const top=host.getBoundingClientRect().top,room=Math.floor(viewH()-Math.max(top,0)-12);
const h=room>280?room:Math.max(320,Math.floor(viewH()-24));
host.style.height=h+'px'}
const prevOn=window.__onSec;window.__onSec=(v,k)=>{if(prevOn)prevOn(v,k);if(v==='runtime')requestAnimationFrame(fit);else stop()};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{fit();if(host.offsetParent)cam(view(SC[sc],ix<0?null:SC[sc].st[ix]))},80)});
if(window.visualViewport)window.visualViewport.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(fit,80)});
const P='.rtm',css=`${P} .kpl{display:flex;flex-direction:column;height:min(720px,calc(100dvh - 48px));min-height:320px;max-height:calc(100dvh - 12px);background:#fff;border:1.5px solid ${INK};border-radius:14px;box-shadow:4px 4px 0 ${INK};overflow:hidden}
${P} .kpbar{flex:none;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 10px;padding:7px 10px;border-bottom:1.5px solid ${INK};background:${ZN}}
${P} .kptab,${P} .kpctl{display:flex;flex-wrap:wrap;align-items:center;gap:5px}
${P} .kpbar button{font:inherit;font-size:var(--t-sm);font-weight:700;min-height:32px;padding:0 9.5px;border-radius:16px;border:1.5px solid ${INK};background:#fff;color:${INK};cursor:pointer;white-space:nowrap}
${P} .kpz{display:inline-flex;align-items:center;gap:5px}${P} .kpz+.kpz{border-left:1.5px solid ${INK}40;padding-left:9px;margin-left:3px}${P} .kpz i{font-style:normal;font-size:var(--t-xs);font-weight:700;color:${MU};margin-right:2px}${P} .kptab button[aria-pressed=true]{background:${INK};color:#fff}${P} .kpbar button:hover{box-shadow:2px 2px 0 ${INK}}
${P} .kpd{--kf:${GR};flex:none;display:grid;grid-template-columns:72px 250px minmax(0,1fr);align-items:center;gap:0 16px;height:62px;padding:4px 16px;border-bottom:1px solid ${INK}33;border-left:6px solid var(--kf);background:#fff}
${P} .kpd.fl{animation:rtfl .6s ease-out}@keyframes rtfl{from{background:${ZN}}}
${P} .kpnw{display:flex;flex-direction:column;gap:3px}${P} .kpn{font:800 var(--t-xl)/1 var(--ff-mono);color:var(--kf)}${P} .kpc2{font:700 var(--t-xs)/1.3 var(--ff-sans)}
${P} .kpg{display:block;width:66px;height:5px;border-radius:3px;background:${INK}1a;overflow:hidden}${P} .kpg i{display:block;height:100%;width:0;background:var(--kf);transition:width .3s}
${P} .kpd h4{margin:0;font-size:var(--t-md);font-weight:700;line-height:1.3}${P} .kpd p{margin:0;font-size:var(--t-sm);line-height:1.5}${P} .kpd .kpk{font-weight:700;color:var(--kf)}
${P} .kpd code{font-family:var(--ff-mono);font-size:var(--t-xs);background:rgba(20,18,16,.06);border-radius:4px;padding:0 4px}
${P} .kpd q.kq{display:inline-block;quotes:none;margin:0 6px 0 0;padding:1px 10px;border-left:4px solid ${MG};background:${ZN};border-radius:0 8px 8px 0;font-weight:700}
${P} .kpsv{--gm:18px;--gs:15.9px}${P} .kpsv{flex:1 1 auto;min-height:200px;background:#fff;padding:4px 4px 2px}${P} .kpsv svg{display:block;width:100%;height:100%}
${P} .kpsv text{font-family:var(--ff-sans);fill:${INK};stroke:none}
${P} .kpsv .zt{font-size:calc(var(--gm)*1.18);font-weight:800;white-space:pre}${P} .brb{fill:${RD}0d;stroke:${RD};stroke-opacity:.5;stroke-dasharray:4 4}${P} .kpsv .brt{font-size:var(--gs);fill:${RD};font-weight:700}${P} .bk{fill:${ZN};fill-opacity:.55;stroke:${NE};stroke-dasharray:5 4}
${P} .nd{cursor:pointer;outline:none}${P} .nd .bx{fill:#fff;stroke-width:1.5}${P} .nd.ou .bx{stroke-width:2}${P} .nd.gd .bx{stroke-width:2.6}${P} .nd[data-k=Assay] .bx{fill:#fdf3ee;stroke-width:2.4}${P} .nd[data-k=HAR] .bx{fill:#f0f4fd}
${P} .nd:hover .bx,${P} .nd:focus-visible .bx{stroke-width:3}
${P} .kpsv .nn{font-size:var(--gm);font-weight:700}${P} .kpsv .pn{font-size:var(--gm);font-weight:700}${P} .kpsv .ns{font-size:var(--gs);fill:${MU}}${P} .kpsv .tn{font-size:var(--gm);font-weight:700}
${P} .nd.zn .bx{fill:#fffdf6;stroke-width:1.6;stroke-dasharray:7 5}${P} .kpsv .zs{font-size:var(--gs);font-weight:400;fill:${MU}}${P} .nd.hl .bx{fill:${ZN};stroke-width:2.4}${P} .kpsv .ps{font-size:var(--gs);font-weight:700}
${P} .kplg{flex:none;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0 18px;padding:1px 10px 5px;font-size:var(--t-xs);line-height:1.4;color:${MU};background:#fff}${P} .kplg span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}${P} .kplg i{width:20px;height:0}${P} .kplg b{font-weight:700;color:#fff;background:${INK};border-radius:4px;padding:0 5px}
${P} .agb{fill:none;stroke:${INK};stroke-opacity:.45;stroke-width:1.3;stroke-dasharray:4 4}${P} .cpl{stroke:${NE};stroke-opacity:.6;stroke-dasharray:5 4}${P} .sb{fill:${INK}}${P} .kpsv .sbt{font-size:var(--gs);font-weight:700;fill:#fff}${P} .kpsv .gs{fill:${RD};fill-opacity:.5}
${P} .nd.tb .bx{fill:#efece2;stroke-width:1.6}${P} .kpsv .nd.tb .nn{fill:${MU}}${P} .tc{display:none;stroke:#fff;stroke-width:3.4}${P} .nd.tb.act .bx{fill:#fff;stroke-width:2}${P} .kpsv .nd.tb.act .nn{fill:${INK}}${P} .nd.tb.act .tc{display:block}${P} .nd.tb.now .tc{stroke:#ffe68a}${P} .nd.tb.now .bx{filter:none!important}
${P} .nd.ag .bx{stroke-width:2}${P} .nd.gw .bx{stroke-width:2.4}${P} .nd[data-k=CP] .bx{fill:none;stroke-width:1.3;stroke-dasharray:5 4}${P} .kpsv .nd[data-k=CP] .nn{font-size:var(--gs);fill:${MU}}${P} .hs{fill:#eaf0fd;stroke:${BL};stroke-width:1.2}${P} .kpsv .hst{font-size:var(--gs);fill:${BL};font-weight:700}${P} .ob{fill:#ffd84d;stroke:${INK};stroke-width:1.6}${P} .kpsv .obt{font-size:var(--gs);font-weight:700}
${P} .nd{transition:opacity .2s}${P} .nd.dz{opacity:.34}${P} .nd.dz:hover,${P} .nd.pk{opacity:1}
${P} .jd rect{fill:#fff;stroke:var(--jc);stroke-width:1.3}${P} .kpsv .js{font-size:var(--gs);font-weight:700;fill:var(--jc)}${P} .jd.on rect{fill:var(--jc)}${P} .kpsv .jd.on .js{fill:#fff}
${P} .ed{fill:none;stroke:var(--fc);stroke-width:2;opacity:.5;transition:opacity .2s}${P} .ed.sx{stroke-width:1.6;stroke-dasharray:5 5}${P} .ed.off{opacity:.18}${P} .ed.insc{opacity:1;stroke-width:2.4}
${P} .run .ed.off{opacity:.22}${P} .run .ed.past{opacity:1}${P} .run .ed.cur{stroke:${INK};stroke-width:3;opacity:1;stroke-dasharray:7 4;animation:rtflow .9s linear infinite}@keyframes rtflow{to{stroke-dashoffset:-22}}
${P} .run .nd.lit:not(.ou):not(.zn) .bx{fill:${ZN}}${P} .nd.now .bx,${P} .nd.pk .bx{stroke:${INK}!important;stroke-width:2.8}${P} .nd.now:not(.ou) .bx,${P} .nd.pk:not(.ou) .bx{fill:#ffe68a;filter:drop-shadow(2.5px 2.5px 0 ${INK})}
${P} .dot{fill:${MG};stroke:#fff;stroke-width:2;pointer-events:none}
${P} .kpl.kfs{border:0;border-radius:0;box-shadow:none;width:100vw;height:100vh}
@media(prefers-reduced-motion:reduce){${P} .run .ed.cur{animation:none}${P} .kpd.fl{animation:none}}
@media(max-width:1200px){${P} .kpd{height:auto;grid-template-columns:72px minmax(0,1fr)}${P} .kpd p{grid-column:1 / -1}}
@media(max-width:960px){${P} .kpl{height:auto;max-height:none;min-height:0}${P} .kpd{height:auto;grid-template-columns:minmax(0,1fr);gap:4px;padding:10px 14px}${P} .kpnw{flex-direction:row;align-items:center;gap:10px}${P} .kpsv{overflow-x:auto;min-height:0}${P} .kpsv svg{width:1300px;height:auto}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
draw();show();requestAnimationFrame(()=>{fit();requestAnimationFrame(fit)});
})();
