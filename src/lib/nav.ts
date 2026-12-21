export interface NavLink {
  path: string
  key: string
}

export interface NavGroup {
  key: string
  links: NavLink[]
}

export const navGroups: NavGroup[] = [
  {
    key: 'brand',
    links: [
      { path: '/logo', key: 'logo' },
      { path: '/colors', key: 'colors' },
      { path: '/typography', key: 'typography' },
      { path: '/graphics', key: 'graphics' },
      { path: '/motion', key: 'motion' },
    ],
  },
  {
    key: 'build',
    links: [
      { path: '/stack', key: 'stack' },
      { path: '/theme', key: 'theme' },
      { path: '/components', key: 'components' },
      { path: '/layout', key: 'layout' },
      { path: '/pages', key: 'pages' },
      { path: '/apps', key: 'apps' },
      { path: '/language', key: 'language' },
    ],
  },
]
