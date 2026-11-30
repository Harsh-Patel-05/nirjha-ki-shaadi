export type WeddingEvent = {
  id: string
  name: string
  dateLabel: string
  dateTime: string
  description: string
  theme: 'sangeet' | 'mandap' | 'ganesh' | 'haldi' | 'wedding'
  highlight?: boolean
}

export const weddingEvents: WeddingEvent[] = [
  {
    id: 'sangeet',
    name: 'Sangeet',
    dateLabel: '19th February 2027',
    dateTime: '2027-02-19',
    description: 'An evening of music, dance, and joyous celebration with family and friends.',
    theme: 'sangeet',
  },
  {
    id: 'mandapmuhurt',
    name: 'Mandapmuhurt',
    dateLabel: '20th February 2027',
    dateTime: '2027-02-20',
    description: 'Sacred beginnings as the mandap is consecrated with tradition and prayer.',
    theme: 'mandap',
  },
  {
    id: 'ganeshthapna',
    name: 'Ganeshthapna',
    dateLabel: '20th February 2027',
    dateTime: '2027-02-20',
    description: 'Invoking Lord Ganesha for blessings, harmony, and an auspicious start.',
    theme: 'ganesh',
  },
  {
    id: 'haldi',
    name: 'Haldi',
    dateLabel: '21st February 2027',
    dateTime: '2027-02-21',
    description: 'A radiant ritual of turmeric, laughter, and marigold-filled festivity.',
    theme: 'haldi',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    dateLabel: '21st February 2027',
    dateTime: '2027-02-21',
    description: 'The sacred union of Jhanvi & Nirmal — a royal celebration of love.',
    theme: 'wedding',
    highlight: true,
  },
]
