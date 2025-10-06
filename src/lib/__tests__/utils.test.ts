import { describe, it, expect } from 'vitest'
import { buildQueryString, formatDate, formatNumber, getStatusColor } from '../utils'

describe('utils', () => {
  describe('buildQueryString', () => {
    it('should build query string from object', () => {
      const params = { name: 'test', age: 25, active: true }
      const result = buildQueryString(params)
      expect(result).toBe('?name=test&age=25&active=true')
    })

    it('should handle empty object', () => {
      const result = buildQueryString({})
      expect(result).toBe('')
    })

    it('should filter out undefined and null values', () => {
      const params = { name: 'test', age: undefined, active: null, empty: '' }
      const result = buildQueryString(params)
      expect(result).toBe('?name=test')
    })

    it('should handle arrays', () => {
      const params = { tags: ['tag1', 'tag2'], name: 'test' }
      const result = buildQueryString(params)
      expect(result).toBe('?tags=tag1&tags=tag2&name=test')
    })
  })

  describe('formatDate', () => {
    it('should format date string', () => {
      const date = '2024-01-15T10:30:00Z'
      const result = formatDate(date)
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}/)
    })

    it('should format Date object', () => {
      const date = new Date('2024-01-15T10:30:00Z')
      const result = formatDate(date)
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}/)
    })
  })

  describe('formatNumber', () => {
    it('should format number with locale', () => {
      const result = formatNumber(1234567)
      expect(result).toMatch(/1\.234\.567/)
    })
  })

  describe('getStatusColor', () => {
    it('should return correct colors for different statuses', () => {
      expect(getStatusColor('ok')).toBe('text-green-600 bg-green-100')
      expect(getStatusColor('fail')).toBe('text-red-600 bg-red-100')
      expect(getStatusColor('pendiente')).toBe('text-yellow-600 bg-yellow-100')
      expect(getStatusColor('unknown')).toBe('text-gray-600 bg-gray-100')
      expect(getStatusColor('procesando')).toBe('text-yellow-600 bg-yellow-100')
    })
  })
})
