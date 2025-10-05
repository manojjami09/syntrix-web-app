/**
 * Format date to readable string
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

/**
 * Truncate text to specified length
 */
export const truncate = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generate unique ID (for mock data)
 */
export const generateId = () => {
  return Date.now() + Math.random().toString(36).substring(2, 9)
}

/**
 * Filter array by search term
 */
export const filterBySearch = (items, searchTerm, fields = []) => {
  const term = searchTerm.toLowerCase()
  return items.filter(item => {
    return fields.some(field => {
      const value = item[field]
      return value && value.toString().toLowerCase().includes(term)
    })
  })
}

/**
 * Group items by a key
 */
export const groupBy = (items, key) => {
  return items.reduce((groups, item) => {
    const value = item[key]
    if (!groups[value]) {
      groups[value] = []
    }
    groups[value].push(item)
    return groups
  }, {})
}
