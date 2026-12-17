/**
 * Approved press coverage and click-to-load YouTube feature metadata.
 *
 * All URLs and video identifiers are stored strictly as static data.
 * No YouTube iframe, external thumbnail, or player script may be initialized
 * until a visitor explicitly activates a video facade in Step 10.10.
 */

import pressEaterLogo from '../assets/logos/press/press-eater.svg'
import pressHellGateLogo from '../assets/logos/press/press-hell-gate.svg'
import pressCitiTourNyLogo from '../assets/logos/press/press-cititourny.svg'
import youtubeThumb01 from '../assets/images/media/youtube-feature-01.webp'
import youtubeThumb02 from '../assets/images/media/youtube-feature-02.webp'

export const pressFeatures = [
  {
    id: 'eater',
    publication: 'Eater',
    url: 'https://ny.eater.com/2024/10/8/24265163/burmese-harp-mohinga-opening-bay-ridge',
    logo: pressEaterLogo,
    logoAlt: 'Eater',
    ariaLabel: 'Read Eater coverage of Burmese Harp (opens in a new tab)',
  },
  {
    id: 'hell-gate',
    publication: 'Hell Gate',
    url: 'https://hellgatenyc.com/burmese-harp-bay-ridge/',
    logo: pressHellGateLogo,
    logoAlt: 'Hell Gate',
    ariaLabel: 'Read Hell Gate coverage of Burmese Harp (opens in a new tab)',
  },
  {
    id: 'cititourny',
    publication: 'CitiTourNY',
    url: 'https://cititour.com/NYC_News/A-Taste-of-Burma-Arrives-at-Burmese-Harp-in-Brooklyn/8713',
    logo: pressCitiTourNyLogo,
    logoAlt: 'CitiTourNY',
    ariaLabel: 'Read CitiTourNY coverage of Burmese Harp (opens in a new tab)',
  },
]

export const videoFeatures = [
  {
    id: 'shiyu-savors-burmese-food',
    videoId: 'Ui9sT4Ol5NU',
    title: 'The Most Underrated Asian Cuisine in the U.S. | The Story of Burmese Food',
    channel: 'Shiyu Savors',
    thumbnail: youtubeThumb01,
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
    thumbnailAlt:
      'Thumbnail for The Most Underrated Asian Cuisine in the U.S. | The Story of Burmese Food by Shiyu Savors',
    watchUrl: 'https://www.youtube.com/watch?v=Ui9sT4Ol5NU',
    embedUrl: 'https://www.youtube-nocookie.com/embed/Ui9sT4Ol5NU?rel=0&autoplay=1',
    embeddabilityVerified: false,
  },
  {
    id: 'ariel-helwani-ufc-328-fight-feasts',
    videoId: 'xua5pfF_Ln8',
    title: 'UFC 328 Fight Feasts: Burmese Food | The Boys in the Back',
    channel: 'The Ariel Helwani Show',
    thumbnail: youtubeThumb02,
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
    thumbnailAlt:
      'Thumbnail for UFC 328 Fight Feasts: Burmese Food | The Boys in the Back by The Ariel Helwani Show',
    watchUrl: 'https://www.youtube.com/watch?v=xua5pfF_Ln8',
    embedUrl: 'https://www.youtube-nocookie.com/embed/xua5pfF_Ln8?rel=0&autoplay=1',
    embeddabilityVerified: false,
  },
]
