/**
 * House Specials & Favorites promotional graphics in owner-approved display order.
 *
 * Asset dimensions (2160 x 2700, 4:5 portrait) are verified in ASSETS.md.
 * Visible pricing ($11.99 noodle dishes, $4 Burmese Tea) and brunch wording
 * were explicitly confirmed by the project owner in Step 10.15A.5 and are
 * reflected in each card's accessible alternative text.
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
    alt: "Mohinga — Myanmar's classic fish noodle soup with rice noodles and fish broth, $11.99.",
    altVerificationPending: false,
  },
  {
    id: 'nan-gyi-thoke',
    name: 'Nan Gyi Thoke',
    image: specialNanGyiThoke,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'A Taste of Burmese Brunch. Nan Gyi Thoke, thick rice noodles with rich, savory Burmese flavors, $11.99. Burmese Tea, $4.',
    altVerificationPending: false,
  },
  {
    id: 'rainbow-noodle-salad',
    name: 'Rainbow Noodle Salad',
    image: specialRainbowNoodleSalad,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'Rainbow Noodle Salad — tangy, savory and full of texture, $11.99. Burmese Tea, $4.',
    altVerificationPending: false,
  },
  {
    id: 'coconut-noodle-soup',
    name: 'Coconut Noodle Soup',
    image: specialCoconutNoodleSoup,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'A Cozy Burmese Brunch. Rich, creamy and comforting Coconut Noodle Soup, $11.99. Burmese Tea, $4.',
    altVerificationPending: false,
  },
]
