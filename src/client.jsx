import React from 'react'
import { App } from './app.jsx'
import zh from '../locale/zh.json'
const id = 'pathwaylens'
export const inject = ['slots', 'locale', 'layout']
function Icon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    >
      <circle cx="10.5" cy="10.5" r="7.7" />
      <path d="m16.3 16.3 5 5M4 12l5-5 5 4 6-7" />
      <circle cx="9" cy="7" r="1.2" fill="currentColor" />
      <circle cx="14" cy="11" r="1.2" fill="currentColor" />
    </svg>
  )
}
export function apply(ctx) {
  const store = {}
  ctx.effect(
    () => ctx.locale.register(id, { zh: { panel: zh.meta.title }, en: { panel: 'PathwayLens' } }),
    'pathwaylens locale',
  )
  const t = ctx.locale.bind(id)
  ctx.slots.inject('main', () =>
    ctx.slots.register({ name: 'main', key: id, locale: id }, () => <App store={store} load={__PL_LOAD__} />),
  )
  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register({ name: 'sidebar.panellist', id, locale: id, order: 18, label: () => t('panel') }, Icon),
  )
}
