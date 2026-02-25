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

export const blueGrayColors: ColorToken[] = [
  { name: 'Blue Gray 50', hex: '#F8F8FC', usage: 'Lightest tinted background' },
  { name: 'Blue Gray 100', hex: '#F0F0F8', usage: 'Light section backgrounds' },
  { name: 'Blue Gray 200', hex: '#E2E2EE', usage: 'Borders, dividers' },
  { name: 'Blue Gray 300', hex: '#CDCDD9', usage: 'Input borders, separators' },
  { name: 'Blue Gray 400', hex: '#A5A5B8', usage: 'Placeholder text, disabled' },
  { name: 'Blue Gray 500', hex: '#7E7E94', usage: 'Muted text, captions' },
  { name: 'Blue Gray 600', hex: '#5E5E72', usage: 'Secondary text' },
  { name: 'Blue Gray 700', hex: '#454558', usage: 'Dark mode body text' },
  { name: 'Blue Gray 800', hex: '#303042', usage: 'Dark mode card backgrounds' },
  { name: 'Blue Gray 900', hex: '#1F1F30', usage: 'Dark mode elevated surfaces' },
  { name: 'Blue Gray 950', hex: '#141422', usage: 'Dark mode deepest background' },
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

export interface LogoFormat {
  label: string
  href: string
}

export interface LogoDownload {
  label: string
  description: string
  variant: 'dark' | 'light'
  preview: string
  formats: LogoFormat[]
}

export const digitalLogos: LogoDownload[] = [
  {
    label: 'Icon + Text — Dark',
    description: 'Full logo with wordmark for dark backgrounds',
    variant: 'dark',
    preview: '/logos/digital/icon-text-dark.svg',
    formats: [
      { label: 'SVG', href: '/logos/digital/icon-text-dark.svg' },
      { label: 'PNG', href: '/logos/digital/icon-text-dark.png' },
      { label: 'PDF', href: '/logos/digital/icon-text-dark.pdf' },
    ],
  },
  {
    label: 'Icon + Text — Light',
    description: 'Full logo with wordmark for light backgrounds',
    variant: 'light',
    preview: '/logos/digital/icon-text-light.svg',
    formats: [
      { label: 'SVG', href: '/logos/digital/icon-text-light.svg' },
      { label: 'PNG', href: '/logos/digital/icon-text-light.png' },
      { label: 'PDF', href: '/logos/digital/icon-text-light.pdf' },
    ],
  },
  {
    label: 'Icon — Dark',
    description: 'Icon mark for dark backgrounds',
    variant: 'dark',
    preview: '/logos/digital/icon-dark.svg',
    formats: [
      { label: 'SVG', href: '/logos/digital/icon-dark.svg' },
      { label: 'PNG', href: '/logos/digital/icon-dark.png' },
      { label: 'PDF', href: '/logos/digital/icon-dark.pdf' },
    ],
  },
  {
    label: 'Icon — Light',
    description: 'Icon mark for light backgrounds',
    variant: 'light',
    preview: '/logos/digital/icon-light.svg',
    formats: [
      { label: 'SVG', href: '/logos/digital/icon-light.svg' },
      { label: 'PNG', href: '/logos/digital/icon-light.png' },
      { label: 'PDF', href: '/logos/digital/icon-light.pdf' },
    ],
  },
  {
    label: 'Text — Dark',
    description: 'Wordmark only for dark backgrounds',
    variant: 'dark',
    preview: '/logos/digital/text-dark.svg',
    formats: [
      { label: 'SVG', href: '/logos/digital/text-dark.svg' },
      { label: 'PNG', href: '/logos/digital/text-dark.png' },
      { label: 'PDF', href: '/logos/digital/text-dark.pdf' },
    ],
  },
  {
    label: 'Text — Light',
    description: 'Wordmark only for light backgrounds',
    variant: 'light',
    preview: '/logos/digital/text-light.svg',
    formats: [
      { label: 'SVG', href: '/logos/digital/text-light.svg' },
      { label: 'PNG', href: '/logos/digital/text-light.png' },
      { label: 'PDF', href: '/logos/digital/text-light.pdf' },
    ],
  },
]

export const printLogos: LogoDownload[] = [
  {
    label: 'Icon + Text — Dark',
    description: 'Full logo with wordmark for dark backgrounds',
    variant: 'dark',
    preview: '/logos/print/icon-text-dark-nobleed.svg',
    formats: [
      { label: 'SVG Bleed', href: '/logos/print/icon-text-dark-bleed.svg' },
      { label: 'SVG No Bleed', href: '/logos/print/icon-text-dark-nobleed.svg' },
      { label: 'PDF Bleed', href: '/logos/print/icon-text-dark-bleed.pdf' },
      { label: 'PDF No Bleed', href: '/logos/print/icon-text-dark-nobleed.pdf' },
    ],
  },
  {
    label: 'Icon + Text — Light',
    description: 'Full logo with wordmark for light backgrounds',
    variant: 'light',
    preview: '/logos/print/icon-text-light-nobleed.svg',
    formats: [
      { label: 'SVG Bleed', href: '/logos/print/icon-text-light-bleed.svg' },
      { label: 'SVG No Bleed', href: '/logos/print/icon-text-light-nobleed.svg' },
      { label: 'PDF Bleed', href: '/logos/print/icon-text-light-bleed.pdf' },
      { label: 'PDF No Bleed', href: '/logos/print/icon-text-light-nobleed.pdf' },
    ],
  },
  {
    label: 'Icon — Dark',
    description: 'Icon mark for dark backgrounds',
    variant: 'dark',
    preview: '/logos/print/icon-dark-nobleed.svg',
    formats: [
      { label: 'SVG Bleed', href: '/logos/print/icon-dark-bleed.svg' },
      { label: 'SVG No Bleed', href: '/logos/print/icon-dark-nobleed.svg' },
      { label: 'PDF Bleed', href: '/logos/print/icon-dark-bleed.pdf' },
      { label: 'PDF No Bleed', href: '/logos/print/icon-dark-nobleed.pdf' },
    ],
  },
  {
    label: 'Icon — Light',
    description: 'Icon mark for light backgrounds',
    variant: 'light',
    preview: '/logos/print/icon-light-nobleed.svg',
    formats: [
      { label: 'SVG Bleed', href: '/logos/print/icon-light-bleed.svg' },
      { label: 'SVG No Bleed', href: '/logos/print/icon-light-nobleed.svg' },
      { label: 'PDF Bleed', href: '/logos/print/icon-light-bleed.pdf' },
      { label: 'PDF No Bleed', href: '/logos/print/icon-light-nobleed.pdf' },
    ],
  },
  {
    label: 'Text — Dark',
    description: 'Wordmark only for dark backgrounds',
    variant: 'dark',
    preview: '/logos/print/text-dark-nobleed.svg',
    formats: [
      { label: 'SVG Bleed', href: '/logos/print/text-dark-bleed.svg' },
      { label: 'SVG No Bleed', href: '/logos/print/text-dark-nobleed.svg' },
      { label: 'PDF Bleed', href: '/logos/print/text-dark-bleed.pdf' },
      { label: 'PDF No Bleed', href: '/logos/print/text-dark-nobleed.pdf' },
    ],
  },
  {
    label: 'Text — Light',
    description: 'Wordmark only for light backgrounds',
    variant: 'light',
    preview: '/logos/print/text-light-nobleed.svg',
    formats: [
      { label: 'SVG Bleed', href: '/logos/print/text-light-bleed.svg' },
      { label: 'SVG No Bleed', href: '/logos/print/text-light-nobleed.svg' },
      { label: 'PDF Bleed', href: '/logos/print/text-light-bleed.pdf' },
      { label: 'PDF No Bleed', href: '/logos/print/text-light-nobleed.pdf' },
    ],
  },
]

export interface GraphicAsset {
  label: string
  description: string
  preview: string
  formats: LogoFormat[]
}

export const graphics: GraphicAsset[] = [
  {
    label: 'Teams Background',
    description: 'Neon logo on dark ribbed background for Microsoft Teams',
    preview: '/graphics/teams_bck.png',
    formats: [
      { label: 'PNG', href: '/graphics/teams_bck.png' },
    ],
  },
  {
    label: 'Logo Vignette',
    description: 'Animated logo vignette for video intros and presentations',
    preview: '/graphics/nimtech_logo_vignette.mp4',
    formats: [
      { label: 'MP4', href: '/graphics/nimtech_logo_vignette.mp4' },
    ],
  },
  {
    label: 'Loading Spinner',
    description: 'Animated N logo spinner with accent trace, standalone SMIL SVG',
    preview: '/graphics/loading-spinner.svg',
    formats: [
      { label: 'SVG', href: '/graphics/loading-spinner.svg' },
    ],
  },
]

export const logoGuidelines = [
  'Maintain minimum clear space equal to the height of the icon dot',
  'Never distort, rotate, or apply effects to the logo',
  'Use the dark version on light backgrounds, light version on dark backgrounds',
  'Minimum size: 24px height for digital, 10mm for print',
  'The wordmark "nimtech" is set in Titillium Web Semi-Bold, lowercase',
]
