// Where each project was first built, for the map on the home page.
// To add one: its project title, the place, and rough coordinates.
export interface Place {
  project: string // must match a title in projects.ts
  label?: string // shorter name for the sign
  at: string
  city: string
  lat: number
  lon: number
  // Which side of the pin the sign goes. 'below' = right, but one sign lower,
  // for a second project at the same spot.
  side: 'left' | 'right' | 'top' | 'bottom' | 'below'
}

// Names written on the map itself. They are decoration, so screen readers skip them.
export interface MapLabel {
  text: string
  kind: 'city' | 'water' | 'road'
  lat: number
  lon: number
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
  labels: MapLabel[]
}

export const maps: TownMap[] = [
  {
    id: 'bay', title: 'Bay Area', west: -122.78, east: -121.68, south: 37.262, north: 37.962,
    places: [
      { project: 'Skyline Transport', label: 'Skyline', at: 'Soda Hall', city: 'UC Berkeley', lat: 37.8756, lon: -122.2588, side: 'right' },
      { project: 'UrbanPilot', at: 'MLK building', city: 'UC Berkeley', lat: 37.8691, lon: -122.2597, side: 'below' },
      { project: 'Next Stop', at: 'YC office', city: 'San Francisco', lat: 37.761, lon: -122.388, side: 'left' },
      { project: 'Stair Master', at: 'RoboHouse', city: 'Menlo Park', lat: 37.453, lon: -122.1817, side: 'left' },
      { project: 'EXCA-Scan', at: 'Actor Labs', city: 'Mountain View', lat: 37.3894, lon: -122.0819, side: 'bottom' },
    ],
    labels: [
      { text: 'Pacific Ocean', kind: 'water', lat: 37.6, lon: -122.65 },
      { text: 'San Francisco Bay', kind: 'water', lat: 37.665, lon: -122.262 },
      { text: 'Golden Gate', kind: 'water', lat: 37.845, lon: -122.61 },
      { text: 'Livermore', kind: 'city', lat: 37.682, lon: -121.795 },
      { text: 'San Mateo', kind: 'city', lat: 37.553, lon: -122.33 },
      { text: 'Hayward', kind: 'city', lat: 37.655, lon: -122.07 },
      { text: 'Fremont', kind: 'city', lat: 37.54, lon: -121.975 },
      { text: 'San Jose', kind: 'city', lat: 37.33, lon: -121.8 },
      { text: '101', kind: 'road', lat: 37.605, lon: -122.388 },
      { text: '880', kind: 'road', lat: 37.6, lon: -122.055 },
    ],
  },
  {
    id: 'la', title: 'Los Angeles', west: -118.62, east: -118.142, south: 33.7, north: 34.176,
    places: [
      { project: 'Flux', at: 'UCLA', city: 'Los Angeles', lat: 34.0703, lon: -118.4468, side: 'top' },
      { project: 'Oxford Driving School', label: 'Oxford Driving', at: 'The school’s office', city: 'Los Angeles', lat: 34.0508, lon: -118.279, side: 'bottom' },
    ],
    labels: [
      { text: 'Pacific Ocean', kind: 'water', lat: 33.925, lon: -118.53 },
      { text: 'Santa Monica', kind: 'city', lat: 34.018, lon: -118.475 },
      { text: 'Glendale', kind: 'city', lat: 34.1425, lon: -118.245 },
      { text: 'LAX', kind: 'city', lat: 33.942, lon: -118.405 },
      { text: 'Torrance', kind: 'city', lat: 33.836, lon: -118.335 },
      { text: 'Long Beach', kind: 'city', lat: 33.785, lon: -118.195 },
      { text: '405', kind: 'road', lat: 33.885, lon: -118.352 },
      { text: '110', kind: 'road', lat: 33.9, lon: -118.28 },
    ],
  },
]
