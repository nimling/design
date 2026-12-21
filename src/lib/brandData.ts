export interface ColorToken {
  id: string
  name: string
  hex: string
}

export interface TypeSpec {
  id: string
  name: string
  family: string
  weight: string
  weightValue: number
  size: string
  lineHeight: string
}

export const primaryColors: ColorToken[] = [
  { id: 'coral', name: 'Coral', hex: '#FE947C' },
  { id: 'peach', name: 'Peach', hex: '#EDA595' },
]

export const secondaryColors: ColorToken[] = [
  { id: 'indigo', name: 'Indigo', hex: '#6966DA' },
  { id: 'navy', name: 'Navy', hex: '#131322' },
  { id: 'darkNavy', name: 'Dark Navy', hex: '#252446' },
  { id: 'midNavy', name: 'Mid Navy', hex: '#1D1D33' },
]

export const neutralColors: ColorToken[] = [
  { id: 'white', name: 'White', hex: '#FFFFFF' },
  { id: 'lightBg', name: 'Light BG', hex: '#F3F3FA' },
  { id: 'softPurple', name: 'Soft Purple', hex: '#EFEFFF' },
  { id: 'navyDark', name: 'Navy', hex: '#131322' },
]

export const blueGrayColors: ColorToken[] = [
  { id: 'bg50', name: 'Blue Gray 50', hex: '#F8F8FC' },
  { id: 'bg100', name: 'Blue Gray 100', hex: '#F0F0F8' },
  { id: 'bg200', name: 'Blue Gray 200', hex: '#E2E2EE' },
  { id: 'bg300', name: 'Blue Gray 300', hex: '#CDCDD9' },
  { id: 'bg400', name: 'Blue Gray 400', hex: '#A5A5B8' },
  { id: 'bg500', name: 'Blue Gray 500', hex: '#7E7E94' },
  { id: 'bg600', name: 'Blue Gray 600', hex: '#5E5E72' },
  { id: 'bg700', name: 'Blue Gray 700', hex: '#454558' },
  { id: 'bg800', name: 'Blue Gray 800', hex: '#303042' },
  { id: 'bg900', name: 'Blue Gray 900', hex: '#1F1F30' },
  { id: 'bg950', name: 'Blue Gray 950', hex: '#141422' },
]

export const titleSpecs: TypeSpec[] = [
  { id: 'titleXl', name: 'Title XL', family: 'Titillium Web', weight: 'Semi-Bold', weightValue: 600, size: '32px', lineHeight: '40px' },
  { id: 'titleL', name: 'Title L', family: 'Titillium Web', weight: 'Semi-Bold', weightValue: 600, size: '24px', lineHeight: '24px' },
  { id: 'titleM', name: 'Title M', family: 'Titillium Web', weight: 'Semi-Bold', weightValue: 600, size: '18px', lineHeight: '24px' },
]

export const bodySpecs: TypeSpec[] = [
  { id: 'bodyL', name: 'Body L', family: 'Work Sans', weight: 'Regular', weightValue: 400, size: '20px', lineHeight: '24px' },
  { id: 'bodyM', name: 'Body M', family: 'Work Sans', weight: 'Regular', weightValue: 400, size: '18px', lineHeight: '24px' },
  { id: 'bodyBase', name: 'Body Base', family: 'Work Sans', weight: 'Regular', weightValue: 400, size: '16px', lineHeight: '24px' },
  { id: 'bodyMedium', name: 'Body Medium', family: 'Work Sans', weight: 'Medium', weightValue: 500, size: '16px', lineHeight: '24px' },
  { id: 'bodySemi', name: 'Body Semi-Bold', family: 'Work Sans', weight: 'Semi-Bold', weightValue: 600, size: '16px', lineHeight: '24px' },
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
  id: string
  variant: 'dark' | 'light'
  preview: string
  formats: LogoFormat[]
}

const digitalFormats = (file: string): LogoFormat[] => [
  { label: 'SVG', href: `/logos/digital/${file}.svg` },
  { label: 'PNG', href: `/logos/digital/${file}.png` },
  { label: 'PDF', href: `/logos/digital/${file}.pdf` },
]

const printFormats = (file: string): LogoFormat[] => [
  { label: 'SVG Bleed', href: `/logos/print/${file}-bleed.svg` },
  { label: 'SVG No Bleed', href: `/logos/print/${file}-nobleed.svg` },
  { label: 'PDF Bleed', href: `/logos/print/${file}-bleed.pdf` },
  { label: 'PDF No Bleed', href: `/logos/print/${file}-nobleed.pdf` },
]

const logoFiles: { id: string; file: string; variant: 'dark' | 'light' }[] = [
  { id: 'iconTextDark', file: 'icon-text-dark', variant: 'dark' },
  { id: 'iconTextLight', file: 'icon-text-light', variant: 'light' },
  { id: 'iconDark', file: 'icon-dark', variant: 'dark' },
  { id: 'iconLight', file: 'icon-light', variant: 'light' },
  { id: 'textDark', file: 'text-dark', variant: 'dark' },
  { id: 'textLight', file: 'text-light', variant: 'light' },
]

export const digitalLogos: LogoDownload[] = logoFiles.map(({ id, file, variant }) => ({
  id,
  variant,
  preview: `/logos/digital/${file}.svg`,
  formats: digitalFormats(file),
}))

export const printLogos: LogoDownload[] = logoFiles.map(({ id, file, variant }) => ({
  id,
  variant,
  preview: `/logos/print/${file}-nobleed.svg`,
  formats: printFormats(file),
}))

export interface GraphicAsset {
  id: string
  preview: string
  formats: LogoFormat[]
}

export const graphics: GraphicAsset[] = [
  {
    id: 'teams',
    preview: '/graphics/teams_bck.png',
    formats: [{ label: 'PNG', href: '/graphics/teams_bck.png' }],
  },
  {
    id: 'vignette',
    preview: '/graphics/nimtech_logo_vignette.mp4',
    formats: [{ label: 'MP4', href: '/graphics/nimtech_logo_vignette.mp4' }],
  },
  {
    id: 'spinner',
    preview: '/graphics/loading-spinner.svg',
    formats: [{ label: 'SVG', href: '/graphics/loading-spinner.svg' }],
  },
]
