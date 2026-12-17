/**
 * House Specials & Favorites promotional graphics in owner-approved display order.
 *
 * Asset dimensions (2160 x 2700, 4:5 portrait) are verified in ASSETS.md.
 * Alternative text was verified against the four original graphics during
 * Step 10.9. No prices, offers, or dietary claims are included in data fields.
 */

import specialMohinga from '../assets/images/specials/special-mohinga.webp'
import specialNanGyiThoke from '../assets/images/specials/special-nan-gyi-thoke.webp'
import specialRainbowNoodleSalad from '../assets/images/specials/special-rainbow-noodle-salad.webp'
import specialCoconutNoodleSoup from '../assets/images/specials/special-coconut-noodle-soup.webp'

export const houseSpecials = [
  {
    id: 'mohinga',
    name: 'Mohinga',
    image: specialMohinga,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: "Mohinga — Myanmar's classic fish noodle soup with rice noodles, fish broth, and Burmese flavors at Burmese Harp",
    altVerificationPending: false,
  },
  {
    id: 'nan-gyi-thoke',
    name: 'Nan Gyi Thoke',
    image: specialNanGyiThoke,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'Nan Gyi Thoke — thick rice noodles with rich, savory Burmese flavors, shown with a cup of Burmese Tea at Burmese Harp',
    altVerificationPending: false,
  },
  {
    id: 'rainbow-noodle-salad',
    name: 'Rainbow Noodle Salad',
    image: specialRainbowNoodleSalad,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'Rainbow Noodle Salad — tangy, savory noodle salad full of texture, shown with a cup of Burmese Tea at Burmese Harp',
    altVerificationPending: false,
  },
  {
    id: 'coconut-noodle-soup',
    name: 'Coconut Noodle Soup',
    image: specialCoconutNoodleSoup,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'Coconut Noodle Soup — rich, creamy, comforting noodle soup, shown with a cup of Burmese Tea at Burmese Harp',
    altVerificationPending: false,
  },
]
