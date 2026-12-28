// Justin waving hello with the capybara, beside the intro on the home page.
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
  B: '#b57a45', // capybara
  D: '#83542d',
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

const CAPYBARA = [
  '...DD..............',
  '.BBBBBB............',
  'BBBBBBBB...........',
  'BBBHBBBBB..........',
  'DBBBBBBBBBBBBBBB...',
  'DBBBBBBBBBBBBBBBBB.',
  'BBBBBBBBBBBBBBBBBBB',
  '.BBBBBBBBBBBBBBBBBB',
  '....BBBBBBBBBBBBBBB',
  '....BBBBBBBBBBBBBBB',
  '....BBBBBBBBBBBBBB.',
  '....DD.DD....DD.DD.',
  '....DD.DD....DD.DD.',
]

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

// Neighbouring pixels of one color become a single rect.
function Pixels({ map, x, y }: { map: string[]; x: number; y: number }) {
  return map.flatMap((row, r) =>
    [...row.matchAll(/([^.])\1*/g)].map((m) => (
      <rect key={`${r}-${m.index}`} x={x + m.index} y={y + r} width={m[0].length} height={1} style={{ fill: COLORS[m[1]] }} />
    )),
  )
}

export function Wave() {
  return (
    <svg className="wave" viewBox="0 0 44 23" shapeRendering="crispEdges" role="img" aria-label="Pixel-art Justin waving and saying hi, next to a capybara">
      <g className="wave__in">
        <Pixels map={ARM_IN} x={0} y={3} />
      </g>
      <g className="wave__out">
        <Pixels map={ARM_OUT} x={0} y={3} />
      </g>
      <Pixels map={JUSTIN} x={8} y={0} />
      <Pixels map={CAPYBARA} x={25} y={10} />
      <Pixels map={BUBBLE} x={24} y={0} />
    </svg>
  )
}
