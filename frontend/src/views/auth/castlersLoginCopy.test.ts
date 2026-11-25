import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  DEFAULT_LOGIN_LOCALE,
  LOGIN_COPY,
  LOGIN_LANGUAGE_OPTIONS,
  SUPPORTED_LOGIN_LOCALES,
  resolveLoginLocale,
} from './castlersLoginCopy.ts'

test('login defaults to English and only offers English and Simplified Chinese', () => {
  assert.equal(DEFAULT_LOGIN_LOCALE, 'en-US')
  assert.deepEqual(
    LOGIN_LANGUAGE_OPTIONS.map((option) => option.value),
    ['en-US', 'zh-CN'],
  )
  assert.equal(resolveLoginLocale(null), 'en-US')
  assert.equal(resolveLoginLocale(''), 'en-US')
  assert.equal(resolveLoginLocale('zh-TW'), 'en-US')
  assert.equal(resolveLoginLocale('ja-JP'), 'en-US')
  assert.equal(resolveLoginLocale('en-US'), 'en-US')
  assert.equal(resolveLoginLocale('zh-CN'), 'zh-CN')
})

test('every supported login locale has the same, non-empty copy', () => {
  const referenceKeys = Object.keys(LOGIN_COPY['en-US']).sort()

  for (const locale of SUPPORTED_LOGIN_LOCALES) {
    const copy = LOGIN_COPY[locale]
    assert.deepEqual(Object.keys(copy).sort(), referenceKeys, locale)

    for (const [key, value] of Object.entries(copy) as Array<[string, unknown]>) {
      if (typeof value === 'function') {
        assert.equal(key, 'oidcLoginWithProvider')
        assert.match(value('Example IdP'), /Example IdP/)
        continue
      }
      if (Array.isArray(value)) {
        assert.equal(value.length, 3, `${locale}.${key}`)
        for (const item of value) {
          assert.equal(typeof item, 'string')
          assert.ok(item.trim().length > 0, `${locale}.${key}`)
        }
        continue
      }
      assert.equal(typeof value, 'string', `${locale}.${key}`)
      assert.ok((value as string).trim().length > 0, `${locale}.${key}`)
    }
  }
})
