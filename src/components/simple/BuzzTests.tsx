import { Clip, Clips } from './Clips'

// The app's four tests, recorded in the iPhone simulator
// (public/projects/buzzbuddy).
const TESTS = [
  { name: 'reaction', title: 'Reaction', what: 'Tap when the box turns green', label: 'Reaction test: a red box says wait, turns green, and shows the time in milliseconds' },
  { name: 'memory', title: 'Memory', what: 'Repeat the pattern on a growing grid', label: 'Memory test: yellow squares flash on a grid, then the same squares are tapped' },
  { name: 'balance', title: 'Balance', what: 'Stand on one leg for 5 seconds', label: 'Balance test: a ring counts down from five seconds' },
  { name: 'walking', title: 'Walking', what: 'Walk with the phone against your chest', label: 'Walking test: a countdown, then a screen that says walk forward until done' },
]

export function BuzzTests() {
  return (
    <div className="sm-wide">
      <Clips>
        <ul className="ex-row ex-row--4 bb-tests">
          {TESTS.map((t) => (
            <li key={t.name}>
              <Clip dir="/projects/buzzbuddy" name={t.name} width={480} height={1044} label={t.label} />
              <p>
                <b>{t.title}</b>
                <br />
                {t.what}
              </p>
            </li>
          ))}
        </ul>
      </Clips>
    </div>
  )
}
