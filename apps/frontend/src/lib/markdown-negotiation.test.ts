import { test } from 'node:test'
import assert from 'node:assert/strict'
import { prefersMarkdown } from './markdown-negotiation'

test('agents asking for markdown get it', () => {
  assert.equal(prefersMarkdown('text/markdown, text/plain;q=0.5'), true)
  assert.equal(prefersMarkdown('text/markdown'), true)
  assert.equal(prefersMarkdown('text/html;q=0.5, text/markdown'), true)
})

test('browsers and generic clients keep HTML', () => {
  assert.equal(prefersMarkdown(null), false)
  assert.equal(prefersMarkdown('*/*'), false)
  assert.equal(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false)
  assert.equal(prefersMarkdown('text/html, text/markdown;q=0.9'), false)
  assert.equal(prefersMarkdown('text/markdown;q=0'), false)
})
