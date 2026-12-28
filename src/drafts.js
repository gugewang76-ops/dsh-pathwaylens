import { demo } from './examples.js'
import { defaults } from './core.js'

// Only the active job is sent to the worker. Retain one in-memory draft per method.
// The reference of a saved job matters: only its exact result can be re-used.
export function blankLike(job, mode = job.opts.mode, keepLibrary = true) {
  const { species, library } = job.opts
  return {
    opts: { ...defaults, species, library, mode },
    input: { text: '' },
    untouched: true,
    ...(keepLibrary && job.gmt ? { gmt: job.gmt } : {}),
    demo: false,
  }
}

export function remember(store, job) {
  store.job = job
  if (job.demo || job.untouched) return job
  store.drafts ??= {}
  store.drafts[job.opts.mode] = job
  return job
}

export function switchDraft(store, job, mode) {
  if (mode === job.opts.mode) return job
  remember(store, job)
  const next = store.drafts?.[mode] ?? (job.demo ? demo(mode, job.opts.species) : blankLike(job, mode))
  return remember(store, next)
}

export function toggleBackground(store, job, enabled) {
  if (job.opts.mode !== 'ora' || !!job.background === enabled) return job
  if (job.background) store.backgroundMemory = job.background
  const background = enabled ? (store.backgroundMemory ?? { text: '' }) : undefined
  return { ...job, background, demo: false, untouched: false }
}

export function forgetAll(store, job) {
  delete store.completed
  delete store.drafts
  delete store.backgroundMemory
  return (store.job = blankLike(job, job.opts.mode, false))
}
