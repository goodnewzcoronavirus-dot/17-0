// [setting, display label, minimum, maximum, increment, unit, default]
const scale=(id,label,min=.65,max=1.35)=>[id,label,min,max,.01,'×',1]
const time=move=>scale(move+'Time','Duration',.75,1.35)
const contact=[
  time('stiff'),scale('stiffWind','Hand extension time'),scale('stiffLoad','Shoulder load'),
  scale('stiffResistance','Resistance',0,1.6),scale('stiffDrive','Drive through contact'),
  ['strikeHeight','Palm height',-.045,.045,.005,' m',0],scale('stiffExit','Exit angle'),
  ['helmetOffset','Helmet target beyond',0,1.6,.01,' m',.84]
]
export const sections={
  'Run & carry':{clip:'Sprint',rows:[
    scale('runDrive','Arm drive'),...['Height','Side','Angle','Bob','Press'].map((id,i)=>
      scale('tuck'+id,['Tuck height','Distance from ribs','Nose angle','Ball bounce','Contact squeeze'][i],.75,1.25)),
    scale('swapTime','Hand transfer time')
  ]},
  Juke:{clip:'Ankle breaker',rows:[
    time('juke'),scale('jukeFake','False step',0,1.6),scale('plantTime','Plant timing',.8,1.2),scale('jukePlant','Plant width & toe angle'),
    scale('jukeDrop','Hip drop'),scale('jukeLean','Shoulder lean'),
    scale('jukeBrake','Braking',.25,1.45),scale('jukeBurst','Cut speed'),scale('jukeView','Camera follow',0,2)
  ]},
  'Stiff arm':{clip:'Stiff-arm drive',rows:[...contact,scale('stiffView','Camera follow',0,2)]},
  Spin:{clip:'Spin escape',rows:[
    time('spin'),scale('spinDip','Hip dip'),scale('spinPivot','Foot pivot'),
    scale('spinArc','Escape width',.5,1.6),scale('spinBrake','Braking',0,1.5),scale('spinView','Camera follow',0,2)
  ]},
  Hurdle:{clip:'Hurdle player',rows:[
    time('hurdle'),scale('hurdleHeight','Jump height',.8,1.3),scale('hurdleReach','Lead leg reach'),
    scale('hurdleTuck','Trail knee tuck'),scale('hurdleBall','Ball lift'),scale('hurdleView','Camera follow',0,2)
  ]},
  Stumble:{clip:'Stumble',rows:[time('stumble'),scale('stumbleDepth','Body drop')]},
  Defender:{clip:'Helmet drive',rows:[
    scale('fallSpeed','Fall speed',.8,1.2),scale('fallReach','Arm reach'),scale('fallTwist','Body rotation'),scale('fallBounce','Landing bounce'),
    scale('fallSlide','Fall distance'),scale('pursuit','Open-field pursuit',.5,1.5),
    scale('cueLead','Swipe prompt lead',.8,1.25)
  ]}
}
export const tuneDefaults=Object.fromEntries(Object.values(sections).flatMap(g=>g.rows.map(r=>[r[0],r[6]])))
