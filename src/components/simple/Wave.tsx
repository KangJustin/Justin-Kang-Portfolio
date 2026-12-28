import { Pixels } from './Pixels'

// Justin waving hello, beside the intro on the home page.
// Each letter is one pixel; the key is COLORS. '.' is empty.
const COLORS: Record<string, string> = {
  H: '#241a16', // hair, eyes
  S: '#f0c39a', // skin
  P: '#e5a184', // cheeks
  M: '#a5553f', // smile
  T: 'var(--shirt)',
  t: 'var(--shirt-dark)',
  J: '#4a6db0', // jeans
  W: '#e9e2d0', // shoes
  F: '#4b3a35', // bubble frame
  C: '#fffbe9',
}

const JUSTIN = [
  '...HHHHHHHH...',
  '.HHHHHHHHHHHH.',
  'HHHHHHHHHHHHHH',
  'HHHHHHHHHHHHHH',
  'HHHHSHHHSHHHHH',
  'HHSSSSSSSSSSHH',
  'HSSSHSSSSHSSSH',
  'SSSSHSSSSHSSSS',
  '.SPPMSSSSMPPS.',
  '.SSSSMMMMSSSS.',
  '..SSSSSSSSSS..',
  '.....SSSS.....',
  '..TTTTTTTTTT..',
  '..TTTTTTTTTTt.',
  '..TTTTTTTTTTtt',
  '..TTTTTTTTTTtt',
  '..TTTTTTTTTTtt',
  '..TTTTTTTTTTSS',
  '..JJJJJJJJJJ..',
  '..JJJJJJJJJJ..',
  '..JJJJ..JJJJ..',
  '..JJJJ..JJJJ..',
  '.WWWWW..WWWWW.',
]

// The two positions of the waving arm.
const ARM_IN = ['...S.S.S..', '...SSSSS..', '...SSSSS..', '...SSSSS..', '....SSS...', '....SSS...', '....SSS...', '....SSS...', '....TTT...', '....TTTTTT', '.....TTTTT', '......TTTT']
const ARM_OUT = ['S.S.S.....', 'SSSSS.....', 'SSSSS.....', 'SSSSS.....', '.SSS......', '..SSS.....', '..SSS.....', '...SSS....', '...TTT....', '....TTTTTT', '.....TTTTT', '......TTTT']

const BUBBLE = [
  '..FFFFFFFFFFFF.',
  '.FCCCCCCCCCCCCF',
  '.FCCHCCHCHCHCCF',
  '.FCCHCCHCCCHCCF',
  '.FCCHHHHCHCHCCF',
  '.FCCHCCHCHCCCCF',
  'FCCCHCCHCHCHCCF',
  'FFCCCCCCCCCCCCF',
  '..FFFFFFFFFFFF.',
]

export function Wave() {
  return (
    <svg className="wave" viewBox="0 0 39 23" shapeRendering="crispEdges" role="img" aria-label="Pixel-art Justin waving and saying hi">
      <g className="wave__in">
        <Pixels colors={COLORS} map={ARM_IN} x={0} y={3} />
      </g>
      <g className="wave__out">
        <Pixels colors={COLORS} map={ARM_OUT} x={0} y={3} />
      </g>
      <Pixels colors={COLORS} map={JUSTIN} x={8} y={0} />
      <Pixels colors={COLORS} map={BUBBLE} x={24} y={0} />
    </svg>
  )
}
