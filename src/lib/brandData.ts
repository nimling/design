export interface ColorToken {
  name: string
  hex: string
  usage: string
}

export interface TypeSpec {
  name: string
  family: string
  weight: string
  weightValue: number
  size: string
  lineHeight: string
  usage: string
}

export const primaryColors: ColorToken[] = [
  { name: 'Coral', hex: '#FE947C', usage: 'Primary accent, CTAs, highlights' },
  { name: 'Peach', hex: '#EDA595', usage: 'Secondary accent, hover states' },
]

export const secondaryColors: ColorToken[] = [
  { name: 'Indigo', hex: '#6966DA', usage: 'Interactive elements, links' },
  { name: 'Navy', hex: '#131322', usage: 'Primary text, dark backgrounds' },
  { name: 'Dark Navy', hex: '#252446', usage: 'Card backgrounds, sections' },
  { name: 'Mid Navy', hex: '#1D1D33', usage: 'Elevated surfaces, overlays' },
]

export const neutralColors: ColorToken[] = [
  { name: 'White', hex: '#FFFFFF', usage: 'Page background, text on dark' },
  { name: 'Light BG', hex: '#F3F3FA', usage: 'Section backgrounds, cards' },
  { name: 'Soft Purple', hex: '#EFEFFF', usage: 'Subtle accents, borders' },
  { name: 'Navy', hex: '#131322', usage: 'Dark mode background' },
]

export const titleSpecs: TypeSpec[] = [
  { name: 'Title XL', family: 'Titillium Web', weight: 'Semi-Bold', weightValue: 600, size: '32px', lineHeight: '40px', usage: 'Page titles, hero headings' },
  { name: 'Title L', family: 'Titillium Web', weight: 'Semi-Bold', weightValue: 600, size: '24px', lineHeight: '24px', usage: 'Section headings' },
  { name: 'Title M', family: 'Titillium Web', weight: 'Semi-Bold', weightValue: 600, size: '18px', lineHeight: '24px', usage: 'Card titles, sub-sections' },
]

export const bodySpecs: TypeSpec[] = [
  { name: 'Body L', family: 'Work Sans', weight: 'Regular', weightValue: 400, size: '20px', lineHeight: '24px', usage: 'Lead paragraphs, intros' },
  { name: 'Body M', family: 'Work Sans', weight: 'Regular', weightValue: 400, size: '18px', lineHeight: '24px', usage: 'Body text, descriptions' },
  { name: 'Body Base', family: 'Work Sans', weight: 'Regular', weightValue: 400, size: '16px', lineHeight: '24px', usage: 'Default body copy' },
  { name: 'Body Medium', family: 'Work Sans', weight: 'Medium', weightValue: 500, size: '16px', lineHeight: '24px', usage: 'Emphasized text, labels' },
  { name: 'Body Semi-Bold', family: 'Work Sans', weight: 'Semi-Bold', weightValue: 600, size: '16px', lineHeight: '24px', usage: 'Buttons, navigation' },
]

export const contrastGuidelines = [
  { foreground: '#FFFFFF', background: '#131322', ratio: '16.8:1', level: 'AAA' },
  { foreground: '#FFFFFF', background: '#252446', ratio: '13.2:1', level: 'AAA' },
  { foreground: '#FFFFFF', background: '#6966DA', ratio: '4.6:1', level: 'AA' },
  { foreground: '#131322', background: '#FE947C', ratio: '5.1:1', level: 'AA' },
  { foreground: '#131322', background: '#F3F3FA', ratio: '15.4:1', level: 'AAA' },
  { foreground: '#131322', background: '#FFFFFF', ratio: '16.8:1', level: 'AAA' },
]

export const logoGuidelines = [
  'Maintain minimum clear space equal to the height of the icon dot',
  'Never distort, rotate, or apply effects to the logo',
  'Use the dark version on light backgrounds, light version on dark backgrounds',
  'Minimum size: 24px height for digital, 10mm for print',
  'The wordmark "nimtech" is set in Titillium Web Semi-Bold, lowercase',
]
