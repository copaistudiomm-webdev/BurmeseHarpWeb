/**
 * House Specials & Favorites promotional graphics in owner-approved display order.
 *
 * Asset dimensions (2160 x 2700, 4:5 portrait) are verified in ASSETS.md.
 * Final alternative text reflecting any embedded artwork text will be verified
 * visually during Step 10.9. No prices, offers, or dietary claims are included.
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
    alt: 'Mohinga featured dish graphic from Burmese Harp',
    altVerificationPending: true,
  },
  {
    id: 'nan-gyi-thoke',
    name: 'Nan Gyi Thoke',
    image: specialNanGyiThoke,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'Nan Gyi Thoke featured dish graphic from Burmese Harp',
    altVerificationPending: true,
  },
  {
    id: 'rainbow-noodle-salad',
    name: 'Rainbow Noodle Salad',
    image: specialRainbowNoodleSalad,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'Rainbow Noodle Salad featured dish graphic from Burmese Harp',
    altVerificationPending: true,
  },
  {
    id: 'coconut-noodle-soup',
    name: 'Coconut Noodle Soup',
    image: specialCoconutNoodleSoup,
    width: 2160,
    height: 2700,
    aspectRatio: '4 / 5',
    alt: 'Coconut Noodle Soup featured dish graphic from Burmese Harp',
    altVerificationPending: true,
  },
]
