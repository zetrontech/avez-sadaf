// All wording is copied from the client's printed card, spelling and capitals as given.
const VENUE_QUERY = 'Church of St. Mary the Virgin, Jagannath Bhatankar Road, Parel East, Mumbai 400012'

export const wedding = {
  title: 'Avez & Sadaf | Wedding Invitation | 26 December 2026',
  monogram: 'A & S',
  groom: 'Avez',
  bride: 'Sadaf',
  bismillah: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ',
  translation: 'In the name of Allah, the most Beneficent, the most Merciful',
  heading: 'Wedding Invitation',
  host: 'Mrs. & Mr. Wasim Ahmed Shaikh',
  request: 'request your gracious presence for the auspicious occasion of the wedding ceremony of their beloved son',
  groomParent: '(S/o. Mr. Wasim Ahmed Shaikh)',
  brideParent: '(D/o. Mr. Raees Ahmed Khan)',
  dateLine: 'Insha Allah on Saturday, 26th December 2026',
  date: 'Saturday, 26th December 2026',
  hijri: '(16 Rajab 1448 Hijri)',
  timeLines: ['After Namaaz-e-Magrib Followed By Dinner', 'Between 7.00 p.m. to 10.00 p.m.'],
  countdownTarget: '2026-12-26T19:00:00+05:30',
  venueName: 'Ground of the Church of St. Mary the Virgin,',
  venueLines: ['Below Elphinstone Bridge, Jagannath Bhatankar Road,', 'Near Parel Railway Station, Parel East,', 'Mumbai - 400012.'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(VENUE_QUERY),
  calendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent('Wedding of Avez & Sadaf') +
    '&dates=20261226T133000Z/20261226T163000Z' +
    '&details=' + encodeURIComponent('Wedding Invitation - Avez weds Sadaf. After Namaaz-e-Magrib Followed By Dinner, Between 7.00 p.m. to 10.00 p.m.') +
    '&location=' + encodeURIComponent('Ground of the Church of St. Mary the Virgin, Below Elphinstone Bridge, Jagannath Bhatankar Road, Near Parel Railway Station, Parel East, Mumbai - 400012'),
  nikkahLine: 'Insha Allah Nikkah Ceremony on Saturday, 26th December, After Zohar at Bilal Masjid, Sewri',
  nikkahTitle: 'Nikkah Ceremony',
  nikkahTime: 'After Zohar',
  nikkahVenue: 'Bilal Masjid, Sewri',
  nikkahMapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Bilal Masjid, Sewri, Mumbai'),
  awaiting: 'Awaiting To Welcome You',
  compliments: 'With Best Compliments From :',
  family: "Shaikh's Family, Relatives & Friends",
  appreciate: 'As We Appreciate Your Love, Presence & Prayers Above All.',
}
