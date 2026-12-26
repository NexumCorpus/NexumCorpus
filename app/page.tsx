import type { ReactNode } from 'react'

const github = 'https://github.com/NexumCorpus'
const url = (repo: string) => github + '/' + repo
const workbench = url('First-Light/releases/latest/download/workbench.html')
const service = url('OnParV2/releases/download/demo-2/onpar-demo.html')

function Mark() {
  return <svg width="39" height="24" viewBox="0 0 48 28" fill="none" aria-hidden="true">
    <path d="M1 26L13 3 25 26 37 3 M10 26L22 3 34 26 46 3" stroke="currentColor" strokeWidth="2.7" />
  </svg>
}

function BookLink({ children, href }: { children: ReactNode, href: string }) {
  return <a href={href} className="arrow">{children}<span aria-hidden="true">↗</span></a>
}

type Choice = {
  label: string
  value: string
  reading: string
  diagram: ReactNode
  status: string
  tone?: 'hold' | 'release'
}
type CaseProps = {
  id: string, serial: string, name: string, title: ReactNode,
  setup: ReactNode, repo: string, question: string, choices: Choice[],
  prerequisite?: string, code?: string, next: [string,string], first?: number
}

function Experiment({id,serial,name,title,setup,repo,question,choices,prerequisite,code,next,first=0}: CaseProps) {
  return <section id={id} className="experiment" aria-labelledby={id+'-name'}>
    <div className="supra mono"><span>{serial} <b>/</b> {name}</span><a href={url(repo)}>Source ↗</a></div>
    <div className="spread">
      <div className="premise">
        <h2 id={id+'-name'}>{title}</h2>
        <p>{setup}</p>
        <BookLink href={next[1]}>{next[0]}</BookLink>
        {code && <div className="terminal"><small>{prerequisite || 'In the project folder'}</small><code>{code}</code></div>}
      </div>
      <fieldset>
        <legend>{question}</legend>
        <div className="picker">
          {choices.map((c,i)=><span key={c.label}>
            <input type="radio" name={id} id={id+'-'+i} aria-controls={id+'-out-'+i} defaultChecked={i===first}/>
            <label htmlFor={id+'-'+i}>{c.label}</label>
          </span>)}
        </div>
        <div className="readouts" aria-live="polite" aria-atomic="true">
          {choices.map((c,i)=><div id={id+'-out-'+i} key={c.label} className={'case '+(c.tone||'')}>
            <div className="diagram" aria-hidden="true">{c.diagram}</div>
            <div className="outcome">
              <div className="readline"><strong>{c.value}</strong><small>{c.status}</small></div>
              <p>{c.reading}</p>
            </div>
          </div>)}
        </div>
      </fieldset>
    </div>
  </section>
}

function Merge({choice}: {choice:number}) {
  const name = ['pricing.total', 'checkout', 'stats.total'][choice]
  return <div className="git">
    <small>tax</small><small>invoice</small>
    <code>+ tax_cents</code><code>{name}</code>
    <svg viewBox="0 0 420 74" fill="none" strokeWidth="1.6">
      <path d="M98 3C98 55 210 12 210 65M322 3C322 55 210 12 210 65" stroke="currentColor"/>
      <circle cx="98" cy="4" r="4" fill="currentColor"/><circle cx="322" cy="4" r="4" fill="currentColor"/>
      <circle cx="210" cy="64" r="8" stroke="currentColor"/><circle cx="210" cy="64" r="2" fill="currentColor"/>
    </svg>
    <small>Git merged cleanly</small>
  </div>
}

function Modules({mode}: {mode:number}) {
  return <div className="rail">
    {['Research','Build','Validate'].map((n,i)=>{
      const free=(mode-1===i)
      return <div className={free?'free':''} key={n}>
        <small>0{i+1}</small><span>{n}</span><i/><small>{free ? (i===0 ? 'Ran' : 'Waiting') : 'Held'}</small>
      </div>
    })}
  </div>
}

function Shots({mode}: {mode:number}) {
  const shots = mode===2 ? [[45,31],[46,16],[47,15]] : mode===1 ? [[12,24],[11,31]] : [[11,31],[12,24]]
  let from = mode===2 ? 1318 : 191
  const start = from
  const panels = shots.map(([n,width])=>{
    const f=from
    from+=width
    return <div key={n} data-color={mode===2 ? (n===46 ? 1 : 0) : n%2} style={{flexBasis:width+'px', flexGrow:width}}>
      <small>F {f}</small><b>{n}</b><em>{width} f</em>
    </div>
  })
  return <div className="reel"><small>Shot number &nbsp; / &nbsp; 30 fps</small><div>{panels}</div>
    <div className="score"><span/>Sound held fixed<span/></div>
    <div className="time"><small>F {start}</small><small>F {from-1}</small></div>
  </div>
}

function Prep({mode}: {mode:number}) {
  return <div className="prep">
    <div><small>Basket</small><small>Sample cost</small></div>
    {['Fresh basil','Roma tomatoes','Lettuce'].map((name,i)=>
      <div key={name} className={i>mode?'out':''}><span>{i<=mode?'✓':'—'} {name}</span><span>{['$20.00','$70.40','$36.00'][i]}</span></div>)}
    <div><small>Order total</small><b>{['$20.00','$90.40','$126.40'][mode]}</b></div>
  </div>
}

function Scores({last}: {last:boolean}) {
  return <div className="trial">
    <div><small>Claimed cases</small><small>{last?'Two holdouts':'One holdout'}</small></div>
    <div className="scores">{[11,5,6,9,...(last?[0]:[])].map((x,i)=>
      <div key={i} className={i>=3?'held':''}><span>{x>0?'+'+x:'Tie'}</span><i style={{height:x*5+2+'px'}}/></div>)}
    </div>
    <small>Points above the incumbent</small>
  </div>
}

function Regrade({fresh}: {fresh:boolean}) {
  return <div className="grading">
    <small>Margin against W-TinyLFU</small>
    {['ad_guard15','ad_thrash'].map((name,i)=>{
      const val = (fresh ? [-.1367,-.1706]:[.0591,.0349])[i]
      return <div key={name}><div><code>{name}</code><b>{val>0?'+':''}{val.toFixed(4)}</b></div>
        <span><i style={{width:(Math.abs(val)*260)+'%',left:val>0?'50%':'auto',right:val<0?'50%':'auto'}}/></span></div>
    })}
    <div className="scale"><small>Behind</small><small>0</small><small>Ahead</small></div>
  </div>
}

const cases: CaseProps[] = [
  {
    serial:'01', id:'edit', repo:'First-Light', name:'Cut Notes / First Light',
    title:<>Who taught <em>whom?</em></>,
    setup:<>Two faces share a line in <i>Likeness</i>. Keep the soundtrack still. Exchange two shots. Where would you look for the effect of a cut you made in the seventh second?</>,
    question:'Follow the picture', next:['Get the offline workbench',workbench],
    choices:[
      {label:'Original',value:'55 frames',status:'Shot map',diagram:<Shots mode={0}/>,
       reading:'Shots 11 and 12 begin at 191 and 222. In one reading, the word belongs to both faces. The frame register alone can’t settle that.'},
      {label:'Swap 11 & 12',value:'Same 55 frames',status:'Paper edit',diagram:<Shots mode={1}/>,
       reading:'Shot 12 now goes first. Shot 11 starts at 215. The human might finish the thought and leave the machine seeming to imitate him.'},
      {label:'Look later',value:'44.97 seconds',status:'Return',diagram:<Shots mode={2}/>,
       reading:'Frame 1,349 opens shot 46. Its pictures stay in place. Could the earlier exchange make this same face look like a pupil? That’s a question for a viewer.'},
    ]
  },
  {
    serial:'02',id:'merge',repo:'Nexum-Graph',name:'Nexum Graph',
    title:<>The merge <em>worked.</em></>,
    setup:<>One branch adds a required tax argument to the pricing function. Another adds an invoice. Git merges the files cleanly in all three cases. Which invoice can still run?</>,
    question:'Choose what the invoice calls',next:['Run the merge example',url('Nexum-Graph#run-the-example')],
    prerequisite:'Git · Python 3.10+ · nex 0.2.1+ on PATH',
    code:'python examples/merge-risk-demo.py --same-name',
    choices:[
      {label:'Pricing',status:'TypeError',value:'Missing tax',tone:'hold',diagram:<Merge choice={0}/>,
       reading:'The invoice calls the changed function with its old arguments. Nexum identifies the definition and its caller. Running the merged Python confirms the error.'},
      {label:'Checkout',status:'Pass',value:'1,620 cents',tone:'release',diagram:<Merge choice={1}/>,
       reading:'The checkout code already supplies 120 cents of tax. The invoice delegates to it. The checker stays quiet and the merged code returns the expected amount.'},
      {label:'Statistics',status:'Pass',value:'1,200 cents',tone:'release',diagram:<Merge choice={2}/>,
       reading:'There are two functions named total. This caller imports the one from stats.py. It takes a slice of the list and has no dependency on the tax calculation.'},
    ]
  },
  {
    serial:'03',id:'control',repo:'director2',name:'Director 2',
    title:<>Whose move <em>is it?</em></>,
    setup:<>You take direct control of three modules. An agent asks for a cycle. Start each case from that same pause. The drill uses the real scheduler and saved state with a mock worker.</>,
    prerequisite:'Python 3.11+ · Install from the repo with pip install .',
    question:'Make the first move',next:['Run the command drill',url('director2#five-minute-start')],code:'python -m director drill --release build',
    choices:[
      {label:'Force a cycle',status:'Held',value:'Zero tasks',tone:'hold',diagram:<Modules mode={0}/>,
       reading:'Taking control also stops a forced cycle. The scheduler reports module_hold. The drill reloads the project to check the decision survived.'},
      {label:'Free Research',status:'Released',value:'One survey',tone:'release',diagram:<Modules mode={1}/>,
       reading:'The survey is ready and now has an allowed worker. Build and Validate remain yours. Releasing one module leaves the others untouched.'},
      {label:'Free Build',status:'Waiting',value:'Zero tasks',diagram:<Modules mode={2}/>,
       reading:'You’ve given Build permission to work. It still needs a survey, and Research is in your hands. The scheduler waits for the missing input.'}
    ]
  },
  {
    serial:'04',id:'service',repo:'OnParV2',name:'OnPar',
    title:<>Ten pizzas until <em>delivery.</em></>,
    setup:<>A fictional kitchen has two bunches of basil left. Its prep sheet says ten Margheritas. Work out what the cook could make after receiving a produce order.</>,
    question:'Put together an order',next:['Open the offline restaurant',service],
    choices:[
      {label:'Basil',value:'20 pizzas',status:'After receipt',diagram:<Prep mode={0}/>,
       reading:'Basil is no longer the limit. Eight pounds of tomatoes will only stretch to 20 pizzas. The cook still has ten on the sheet while the order is in transit.'},
      {label:'+ Tomatoes',value:'36 pizzas',status:'After receipt',tone:'release',diagram:<Prep mode={1}/>,
       reading:'Adding tomatoes brings the order to $90.40. Now mozzarella is the limit. You can try sending the order in the demo and check the kitchen before and after receipt.'},
      {label:'+ Lettuce',value:'36 pizzas',status:'After receipt',diagram:<Prep mode={2}/>,
       reading:'The extra $36 buys no more pizzas. The lettuce might earn its place in a different dish. A single recipe can’t tell you what the entire restaurant needs.'},
    ]
  },
  {
    serial:'05',id:'tie',repo:'Demiurge',name:'Demiurge',
    title:<>Four wins and <em>a tie.</em></>,
    setup:<>A proposed solver must beat the incumbent on every case. Three examples come with the proposal. How much more evidence would you ask for before accepting the change?</>,
    question:'Set the number of independent cases',next:['Replay the four proposals',url('Demiurge#change-one-setting')],code:'python reproduce.py --holdout 2',
    choices:[
      {label:'One holdout',status:'Shorter check',value:'Accepted',tone:'release',diagram:<Scores last={false}/>,
       reading:'The first extra case is a win by nine points. The shorter check would admit this proposal. Running the replay with one holdout exits 1 because that changes the recorded verdict.'},
      {label:'Two holdouts',status:'Recorded verdict',value:'Rejected',tone:'hold',diagram:<Scores last/>,
       reading:'On seed 49,786 both solvers score 2,119. The rule requires a strict win. The two-holdout replay exits 0 because it recovers the rejection.'},
    ]
  },
  {
    serial:'06',id:'cache',repo:'rde-field-report',name:'Recursive Discovery Engine',
    title:<>Give the win <em>back.</em></>,
    setup:<>In a run of fourteen candidates, two cache policies beat their benchmark. Keep the policies and comparison fixed. Give them a different family of workloads.</>,
    question:'Choose the workloads',next:['Check the field report',url('rde-field-report#check-the-v11-numbers-yourself')],code:'python verification/selftest.py',
    choices:[
      {label:'Benchmark',status:'Recorded v11',tone:'release',value:'Both ahead',diagram:<Regrade fresh={false}/>,
       reading:'The measured margins were +0.0591 for ad_guard15 and +0.0349 for ad_thrash. Positive margins mean the candidate beat the W-TinyLFU comparison policy.'},
      {label:'Fresh workloads',status:'Recorded v11',tone:'hold',value:'Both behind',diagram:<Regrade fresh/>,
       reading:'The same two policies fell to −0.1367 and −0.1706 respectively. These numbers belong to one saved run. Repeating the experiment can produce different margins.'},
    ]
  },
]

const library = [
  ['Glass Receipt','Remove the evidence and rebuild a matching manifest. Can the report still pass?','glass-receipt#try-to-fool-it'],
  ['Boundary','Six public tests passed. Hidden probes found errors in two areas the agent marked verified.','boundary#read-one-run'],
  ['Emergent Geometry','A geometric signal in monitored circuits, and a separate study where early warning fell short.','emergent-geometry-engine'],
  ['Herald','An adapter shortens a request. Does the speaker’s correction survive a retry?','Herald#quickstart'],
  ['Roomline','Two fictional writers hand off a task. Offline only. Live voice is on hold while the consent helper is corrected.','Roomline/releases/tag/v0.5.1-alpha.1'],
]

export default function Page() {
  return <>
    <a href="#cases" className="skip">Skip to the cases</a>
    <header id="top" className="shell">
      <a href={github} className="word" aria-label="Nexum Corpus on GitHub"><Mark/>Nexum Corpus</a>
      <nav aria-label="Field guide"><a href="#cases">Cases</a><a href="#library">Library</a><a href={github}>GitHub ↗</a></nav>
    </header>
    <main>
      <section className="shell front" aria-labelledby="cover">
        <div className="title">
          <div className="mono"><span className="bullet"/> Field guide &nbsp; / &nbsp; Vol. 01</div>
          <h1 id="cover">Change <br/><em>one thing.</em></h1>
          <p>Move a cut. Release one module. Change a benchmark. What changes further down the line?</p>
          <a className="turn" href="#cases">Explore six cases <span>↓</span></a>
        </div>
        <figure>
          <div className="plate" role="img" aria-label="A half-twisted band with a point for every shot start, highlighting frame 191 of Likeness."/>
          <figcaption><span>First Light</span>8 films &nbsp; / &nbsp; 422 shot starts</figcaption>
        </figure>
      </section>
      <div className="shell index" id="cases">
        <p><strong>Choose a variation.</strong> These diagrams replay saved examples and a paper edit. Follow the source links to run the software or inspect the records yourself.</p>
        <nav aria-label="Jump to a case">{cases.map(c=><a key={c.id} href={'#'+c.id}><span>{c.serial}</span>{c.id==='edit'?'Film':c.id==='cache'?'Cache':c.name}</a>)}</nav>
      </div>
      <div className="shell">{cases.map(c=><Experiment key={c.id} {...c}/>)}</div>
      <section className="library" id="library">
        <div className="shell">
          <div className="mono">Further reading</div><h2>The <em>library.</em></h2>
          <ul>{library.map(([name,text,path])=><li key={name}><a href={url(path)}>
            <strong>{name}</strong><span>{text}</span><b aria-hidden="true">↗</b>
          </a></li>)}</ul>
          <p className="credit">Nexum Corpus is an independent studio directed by Daniel. Work here spans several generations of AI collaborators, including Claude and Iris. The diagrams use public examples. Film and music are outside this edition.</p>
          <footer><a href="#top" className="word"><Mark/>Back to the top ↑</a><a href={url('NexumCorpus/blob/master/BRAND.md')}>How we drew the cover ↗</a></footer>
        </div>
      </section>
    </main>
  </>
}
