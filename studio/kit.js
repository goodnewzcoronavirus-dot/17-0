import { hp } from '../src3d/kits.js'

// Original slanted pennant, drawn in cm on the curved shell.
function pennant(g,color,points){
  g.fillStyle=color
  g.beginPath()
  for(let i=0;i<points.length;i++){
    const a=points[i], b=points[(i+1)%points.length]
    for(let j=0;j<8;j++) g.lineTo(...hp(a[0]+(b[0]-a[0])*j/8,a[1]+(b[1]-a[1])*j/8))
  }
  g.closePath()
  g.fill()
}
export function kit(c){
  const {primary,accent,trim,shell,pants,cage}=c
  return {
    jersey:primary,trim, num:accent,out:shell,out2:trim,pants,helmet:shell,
    mask:cage,bump:'#e8eaeb',sock:c.sockColor,sleeve:c.layerColor,glove:trim,
    font:1,fin:['Gloss','Matte','Metallic'].indexOf(c.finish),big:1,
    shoulder(g){
      for(const [color,start,width] of [[shell,404,85],[trim,397,9],[accent,424,17]]){
        g.fillStyle=color
        g.beginPath()
        g.moveTo(start,0);g.lineTo(start+width,0);g.lineTo(start+width+6,256)
        g.lineTo(start+width,512);g.lineTo(start,512);g.lineTo(start+6,256);g.fill()
      }
    },
    side(g){
      g.fillStyle=primary
      g.beginPath();g.moveTo(193,0);g.lineTo(308,0);g.lineTo(308,415);g.lineTo(261,480);g.lineTo(194,240);g.fill()
      g.fillStyle=trim;g.beginPath();g.moveTo(183,0);g.lineTo(204,0);g.lineTo(204,236);g.lineTo(262,480);g.lineTo(183,238);g.fill()
    },
    mark(g){
      pennant(g,accent,[[-9,6.8],[6.4,6.8],[0,-.4],[-3.4,-.4],[.6,4.6]])
      pennant(g,trim,[[-8,4.7],[.1,3.9],[-1.5,2],[-6.3,2.9]])
      pennant(g,accent,[[-6,2.1],[-2.2,1.4],[-3.8,.1]])
    },
    crown(g,w,h){
      g.fillStyle=trim;g.fillRect(0,0,w*.174,h)
      g.fillStyle=accent;g.fillRect(w*.215,0,w*.057,h)
    },
    collar(g,w,h){
      g.fillStyle=shell;g.fillRect(0,0,w,h)
      g.fillStyle=trim;g.fillRect(0,h*.19,w,h*.105)
      g.fillStyle=primary;g.fillRect(0,0,w,h*.12)
    },
    socks:[[trim,.015,.067],[primary,.104,.202]],
    hem:[[shell,.58,.96],[trim,.60,.67],[accent,.73,.79]]
  }
}
