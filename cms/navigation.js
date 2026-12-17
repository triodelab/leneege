export const defaultNavigation = [
  { label: 'Forside', href: '/' },
  { label: 'Ydelser', href: '/ydelser/', children: [
    { label: 'Alle ydelser', href: '/ydelser/' },
    { label: 'Stress, angst og uro', href: '/ydelser/kropsterapi/' },
    { label: 'Traumeterapi', href: '/ydelser/traumeterapi/' },
    { label: 'SE-terapi', href: '/ydelser/se-terapi/' },
    { label: 'Smerter', href: '/ydelser/smertebehandling/' },
    { label: 'PTSD og kompleks PTSD', href: '/ydelser/ptsd-behandling/' },
    { label: 'Egenterapi for terapeuter og psykologer', href: '/ydelser/egenterapi/' },
  ] },
  { label: 'Book en tid', href: 'https://vanloese-kropsterapi.planway.com/', newWindow: true },
  { label: 'Priser', href: '/priser/' },
  { label: 'Om mig', href: '/om-mig/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakt', href: '/kontakt/' },
];
