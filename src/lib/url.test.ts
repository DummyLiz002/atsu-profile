import { describe, expect, it } from 'vitest'
import { displayUrl, normalizeUrl } from './url'

describe('normalizeUrl', () => {
  it.each([
    ['instagram.com/nama', 'https://instagram.com/nama'],
    ['  https://discord.gg/abc  ', 'https://discord.gg/abc'],
    ['http://contoh.com', 'http://contoh.com/'],
    ['tiktok.com/@nama', 'https://tiktok.com/@nama'],
    ['contoh.com:8080/a', 'https://contoh.com:8080/a'],
    ['HTTPS://Contoh.com/A', 'https://contoh.com/A'],
  ])('accepts %s', (input, expected) => {
    expect(normalizeUrl(input)).toBe(expected)
  })

  it.each([
    '',
    '   ',
    'discord',
    'dua kata.com',
    'javascript:alert(1)',
    'JavaScript:alert(1)//x.com',
    'data:text/html,<b>x</b>',
    'mailto:a@b.com',
    'https://user:pass@bank.com',
    'https://',
  ])('rejects %j', (input) => {
    expect(normalizeUrl(input)).toBeNull()
  })

  it('survives being shown and saved again', () => {
    for (const url of ['https://a.com/', 'http://a.com/', 'https://a.com/b?c=d#e']) {
      expect(normalizeUrl(displayUrl(url))).toBe(url)
    }
  })
})
