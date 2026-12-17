/**
 * Centralized business identity and contact information for Burmese Harp.
 *
 * Confirmed facts are stored directly. Public-facing contact, address, hours,
 * and directions fields remain `null` with `verified: false` until explicitly
 * confirmed by the restaurant owner so unverified details are never published.
 */

export const restaurantInfo = {
  name: 'Burmese Harp',
  cuisine: 'Burmese',
  neighborhood: 'Bay Ridge, Brooklyn, New York',
  shortLocation: 'Bay Ridge, Brooklyn',
  address: {
    verified: false,
    street: null,
    city: null,
    state: null,
    postalCode: null,
    formattedLines: [],
  },
  phone: {
    verified: false,
    display: null,
    href: null,
  },
  hours: {
    verified: false,
    // Structured schedule entries (e.g. { id, days, timeRange }) populated upon confirmation.
    // Live "Open Now" status logic is intentionally excluded from v1.
    schedule: [],
    kitchenClosingTime: null,
    walkInPolicy: null,
  },
  directions: {
    verified: false,
    label: 'Get Directions',
    url: null,
  },
  copyright: {
    owner: 'Burmese Harp',
    year: new Date().getFullYear(),
  },
}

export function getCopyrightText() {
  return `Copyright © ${restaurantInfo.copyright.year} ${restaurantInfo.copyright.owner}`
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
