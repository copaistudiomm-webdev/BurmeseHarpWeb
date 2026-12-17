/**
 * Centralized business identity and contact information for Burmese Harp.
 *
 * Address, telephone, opening hours, kitchen closing time, walk-in policy, and
 * directions URL reflect owner-confirmed values (America/New_York local time).
 */

export const restaurantInfo = {
  name: 'Burmese Harp',
  cuisine: 'Burmese',
  neighborhood: 'Bay Ridge, Brooklyn, New York',
  shortLocation: 'Bay Ridge, Brooklyn',
  address: {
    verified: true,
    street: '8510 4th Avenue',
    city: 'Brooklyn',
    state: 'NY',
    postalCode: '11209',
    country: 'USA',
    formattedLines: ['8510 4th Avenue', 'Brooklyn, NY 11209'],
  },
  phone: {
    verified: true,
    display: '(347) 517-4225',
    href: 'tel:+13475174225',
  },
  hours: {
    verified: true,
    timeZone: 'America/New_York',
    // Live "Open Now" status logic is intentionally excluded from v1.
    schedule: [
      {
        id: 'daily',
        days: 'Monday – Sunday',
        timeRange: '11:30 AM – 8:30 PM',
      },
    ],
    kitchenClosingTime: '8:00 PM',
    kitchenNote: 'Kitchen closes at 8:00 PM',
    walkInPolicy: 'Walk-ins welcome',
  },
  directions: {
    verified: true,
    label: 'Get Directions',
    url: 'https://www.google.com/maps/dir/?api=1&destination=8510%204th%20Avenue%2C%20Brooklyn%2C%20NY%2011209%2C%20USA',
  },
  copyright: {
    owner: 'Burmese Harp',
  },
}

export function getCopyrightText() {
  const currentYear = new Date().getFullYear()
  return `© ${currentYear} ${restaurantInfo.copyright.owner}. All rights reserved.`
}

export function hasConfirmedAddress() {
  return restaurantInfo.address.verified && restaurantInfo.address.formattedLines.length > 0
}

export function hasConfirmedPhone() {
  return (
    restaurantInfo.phone.verified &&
    Boolean(restaurantInfo.phone.display) &&
    Boolean(restaurantInfo.phone.href)
  )
}

export function hasConfirmedHours() {
  return restaurantInfo.hours.verified && restaurantInfo.hours.schedule.length > 0
}

export function hasConfirmedDirections() {
  return restaurantInfo.directions.verified && Boolean(restaurantInfo.directions.url)
}
