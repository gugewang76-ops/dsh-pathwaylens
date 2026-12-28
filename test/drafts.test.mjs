import { test } from 'node:test'
import assert from 'node:assert/strict'
import { demo } from '../src/examples.js'
import { blankLike, remember, switchDraft, toggleBackground, forgetAll } from '../src/drafts.js'

function fixture() {
  const store = {}
  const { opts } = demo('ora', 'mouse')
  const job = remember(store, {
    input: { text: 'Cdk1 Ccnb1 Ccnb2' },
    background: { name: 'measured.txt', bytes: new Uint8Array([65, 66]) },
    opts: { ...opts, alpha: 0.01, backgroundColumn: 'Measured' },
    demo: false,
  })
  store.completed = { job, result: { value: 1 } }
  return { store, job }
}

test('reselecting the active method is a no-op, including the measured universe and its columns', () => {
  const { store, job } = fixture()
  assert.strictEqual(switchDraft(store, job, 'ora'), store.completed.job)
  assert.strictEqual(store.job.background, job.background)
  assert.equal(store.job.opts.backgroundColumn, 'Measured')
})

test('editing and returning to another method recovers exact inputs without leaking background or columns', () => {
  const { store, job } = fixture()
  const fresh = switchDraft(store, job, 'gsea')
  assert.equal(fresh.input.text, '')
  assert.equal(fresh.background, undefined)
  assert.equal(fresh.opts.backgroundColumn, undefined)
  assert.equal(fresh.opts.species, 'mouse')
  assert.equal(fresh.opts.library, 'reactome-mouse')
  const ranking = remember(store, {
    ...fresh,
    untouched: false,
    input: { text: 'X\t2\nY\t-1' },
    opts: { ...fresh.opts, weight: 0, seed: 9 },
  })
  const de = switchDraft(store, ranking, 'de')
  assert.equal(de.input.text, '')
  assert.equal(de.background, undefined)
  const ora = switchDraft(store, de, 'ora')
  assert.strictEqual(ora, store.completed.job)
  assert.equal(ora.opts.alpha, 0.01)
  assert.strictEqual(ora.background, job.background)
  assert.strictEqual(switchDraft(store, ora, 'gsea'), ranking)
})

test('demo navigation leaves user drafts intact and ignores an untouched empty form', () => {
  const { store, job } = fixture()
  const unused = switchDraft(store, job, 'de')
  const sample = remember(store, demo('gsea', 'human'))
  assert.equal(unused.untouched, true)
  assert.equal(switchDraft(store, sample, 'de').demo, true)
  assert.strictEqual(switchDraft(store, store.job, 'ora'), job)
  assert.strictEqual(remember(store, demo()).demo, true)
  assert.strictEqual(store.drafts.ora, job)
})

test('library background can be selected explicitly and the previous measurement restored', () => {
  const { store, job } = fixture()
  const baseline = remember(store, toggleBackground(store, job, false))
  assert.equal(baseline.background, undefined)
  assert(!JSON.stringify(baseline).includes('measured.txt'))
  const restored = toggleBackground(store, baseline, true)
  assert.strictEqual(restored.background, job.background)
  assert.strictEqual(toggleBackground(store, restored, true), restored)
  const other = blankLike(job, 'gsea')
  assert.strictEqual(toggleBackground(store, other, true), other)
})

test('a full session clear removes hidden drafts, saved files, background and completed data', () => {
  const { store, job } = fixture()
  remember(store, toggleBackground(store, job, false))
  const other = switchDraft(store, store.job, 'de')
  const file = remember(store, {
    ...other,
    untouched: false,
    input: { name: 'demo.xlsx', bytes: Uint8Array.of(3) },
    gmt: { name: 'user.gmt' },
  })
  const empty = forgetAll(store, file)
  assert.deepEqual(Object.keys(store), ['job'])
  assert.equal(empty.input.text, '')
  assert.equal(empty.gmt, undefined)
  assert.equal(empty.opts.mode, 'de')
  assert.equal(switchDraft(store, empty, 'ora').background, undefined)
  assert.equal(toggleBackground(store, store.job, true).background.text, '')
})
