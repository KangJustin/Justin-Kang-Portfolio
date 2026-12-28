// Where each project was first built, for the map on the home page.
// To add one: its project title, the place, and rough coordinates.
export interface Place {
  project: string // must match a title in projects.ts
  label?: string // shorter name for the sign
  at: string
  city: string
  lat: number
  lon: number
  side: 'left' | 'right' | 'top' | 'bottom' // which side of the pin the sign goes
}

export interface TownMap {
  id: 'bay' | 'la'
  title: string
  // Edges of the drawing. Same numbers as scripts/town/make-map.py.
  west: number
  east: number
  south: number
  north: number
  places: Place[]
}

export const maps: TownMap[] = [
  {
    id: 'bay', title: 'Bay Area', west: -122.715, east: -121.785, south: 37.336, north: 37.93,
    places: [
      { project: 'Skyline Transport', label: 'Skyline', at: 'Soda Hall', city: 'UC Berkeley', lat: 37.8756, lon: -122.2588, side: 'right' },
      { project: 'UrbanPilot', at: 'MLK building', city: 'UC Berkeley', lat: 37.8691, lon: -122.2597, side: 'left' },
      { project: 'Next Stop', at: 'YC office', city: 'San Francisco', lat: 37.761, lon: -122.388, side: 'left' },
      { project: 'Stair Master', at: 'RoboHouse', city: 'Menlo Park', lat: 37.453, lon: -122.1817, side: 'left' },
      { project: 'EXCA-Scan', at: 'Actor Labs', city: 'Mountain View', lat: 37.3894, lon: -122.0819, side: 'right' },
    ],
  },
  {
    id: 'la', title: 'Los Angeles', west: -118.62, east: -118.142, south: 33.7, north: 34.176,
    places: [
      { project: 'Flux', at: 'UCLA', city: 'Los Angeles', lat: 34.0703, lon: -118.4468, side: 'top' },
      { project: 'Oxford Driving School', label: 'Oxford Driving', at: 'The school’s office', city: 'Los Angeles', lat: 34.0508, lon: -118.279, side: 'bottom' },
    ],
  },
]
