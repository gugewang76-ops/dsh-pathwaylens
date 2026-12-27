import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import assert from 'node:assert/strict'
const host = process.argv.includes('--host')
const out = resolve('build', host ? 'host' : 'offline')
mkdirSync(out, { recursive: true })
const safe = (s) => String(s).replace(/(token=)[^\s&#'"]+/g, '$1…')
let server, browser, p
async function start() {
  if (!host) return pathToFileURL(resolve('build/PathwayLens.html')).href
  const desktop = process.env.PL_DSH_EXE
  assert(
    process.env.DSH_HOME && process.env.PL_PROFILE && process.env.PL_PROFILE !== 'desktop',
    'Choose an isolated DSH_HOME and PL_PROFILE.',
  )
  const args = ['--profile', process.env.PL_PROFILE, '--host', '127.0.0.1', '--port', '0', '--no-open']
  const env = {
    ...process.env,
    DEEPSEEK_API_KEY: 'local-ui-test',
    DEEPSEEK_BASE_URL: 'http://127.0.0.1:1/anthropic',
  }
  if (desktop) {
    env.ELECTRON_RUN_AS_NODE = '1'
    args.unshift(
      '--expose-internals',
      resolve(desktop, '../resources/app.asar/dsh/node_modules/@deepseek-ai/dsh-desktop-host/lib/cli.js'),
    )
  }
  server = spawn(desktop || 'dsh', args, { cwd: out, env, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
  return await new Promise((ok, fail) => {
    let log = ''
    const listener = (chunk) => {
      log += chunk
      const url = log.match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[A-Za-z0-9._~%+-]+/)
      if (url) {
        clearTimeout(t)
        ok(url[0])
      }
    }
    const t = setTimeout(() => fail(Error('Host timeout ' + safe(log).slice(-900))), 30000)
    server.on('exit', (code) => {
      clearTimeout(t)
      fail(Error('Host exited ' + code + ' ' + safe(log).slice(-900)))
    })
    server.on('error', fail)
    server.stdout.on('data', listener)
    server.stderr.on('data', listener)
  })
}
try {
  const url = await start()
  browser = await chromium.launch({
    ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'msedge' }),
    headless: true,
  })
  p = await browser.newPage({
    viewport: { width: host ? 1610 : 1400, height: 1060 },
    locale: 'zh-CN',
    acceptDownloads: true,
  })
  p.setDefaultTimeout(12000)
  const errors = [],
    remote = []
  p.on('pageerror', (e) => errors.push(safe(e.message).slice(0, 200)))
  p.on('request', (r) => {
    if (/^https?:/.test(r.url()) && (!host || !r.url().startsWith('http://127.0.0.1:')))
      remote.push(new URL(r.url()).origin)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') console.log('Console', safe(m.text()).slice(0, 200))
  })
  const app = p.locator('.pl-app'),
    btn = (n, t = app) => t.getByRole('button', { name: n, exact: true }).first(),
    click = (n, t) => btn(n, t).click()
  const shot = async (name) => {
    await p.mouse.move(2, 3)
    await p.waitForTimeout(180)
    await p.screenshot({ path: out + '/' + name + '.png' })
  }
  const wait = async () => {
    await app.locator('.pl-figure,.pl-error').first().waitFor({ timeout: 18000 })
    if (await app.locator('.pl-error').count()) throw Error(await app.locator('.pl-error').innerText())
  }
  await p.goto(url, { waitUntil: 'domcontentloaded' })
  if (host) {
    const next = p.getByRole('button', { name: /^(继续|Continue)$/ }).first()
    if (
      await next.waitFor({ timeout: 5000 }).then(
        () => true,
        () => false,
      )
    )
      await next.click()
    await p
      .getByText('开始使用', { exact: true })
      .first()
      .waitFor({ timeout: 2500 })
      .catch(() => {})
    await p.keyboard.press('Escape')
    await p.getByText('基因富集分析', { exact: true }).first().click()
  }
  await wait()
  const metrics = async () => app.locator('.pl-summary strong').allTextContents()
  assert.deepEqual(await metrics(), ['24', '11,513', '2,156', '72'])
  await shot('PathwayLens')
  console.log('ORA summary', await metrics())
  await app.getByLabel('精简相似条目').check()
  assert((await app.locator('.pl-hint').innerText()).includes('Jaccard'))
  await app.getByLabel('精简相似条目').uncheck()
  await app.locator('.pl-related summary').click()
  await app.locator('.pl-related button').first().click()
  assert.deepEqual(await metrics(), ['24', '11,513', '2,156', '72'])
  await app.locator('.pl-hit').first().click()
  await click('条形图')
  await click('基因矩阵')
  await shot('matrix')
  await click('输入核对')
  await click('需复核')
  assert((await app.locator('table').innerText()).includes('MKI67'))
  await click('结果表')
  await app.getByLabel('搜索结果').fill('R-HSA-69306')
  assert.equal(await app.locator('tbody tr').count(), 1)
  const download = async (label, file) => {
    const dl = p.waitForEvent('download')
    await click(label)
    const res = await dl
    await res.saveAs(out + '/' + file)
    console.log(file, statSync(out + '/' + file).size, 'bytes')
  }
  await download('筛选 CSV', 'filtered.csv')
  assert(readFileSync(out + '/filtered.csv', 'utf8').includes('DNA Replication'))
  await click('预排序')
  await wait()
  assert.equal((await metrics())[0], '150')
  await click('富集曲线')
  await shot('trace')
  await download('SVG', 'curve.svg')
  await download('PNG', 'curve.png')
  await download('导出 Excel', 'ranked.xlsx')
  await click('清空')
  await app.locator('.pl-controls summary').click()
  await app.getByLabel('工作表', { exact: true }).fill('完整排名')
  await app.getByLabel('基因表文件').setInputFiles(out + '/ranked.xlsx')
  await click('运行分析')
  await wait()
  assert.deepEqual((await metrics()).slice(0, 3), ['150', '149', '429'])
  await app.locator('.pl-controls summary').click()
  await click('载入示例')
  await wait()
  await click('差异表')
  await wait()
  assert.equal((await metrics())[0], '25')
  await shot('de')
  await click('下调')
  await click('运行分析')
  await wait()
  assert.equal((await metrics())[0], '18')
  await click('基因列表')
  await click('载入示例')
  await wait()
  await app.getByLabel('物种', { exact: true }).selectOption('mouse')
  await wait()
  assert.equal((await metrics())[1], '9,053')
  await app.getByLabel('基因集库', { exact: true }).selectOption('go-bp-mouse')
  await click('运行分析')
  await wait()
  console.log('GO mouse', await metrics())
  await app.getByLabel('物种', { exact: true }).selectOption('custom')
  await click('载入示例')
  await wait()
  await click('清空')
  await app.getByLabel('输入基因', { exact: true }).fill('a b c d e f')
  await app
    .getByLabel('导入 GMT文件')
    .setInputFiles({
      name: 'test.gmt',
      mimeType: 'text/plain',
      buffer: Buffer.from('A\tAlpha\ta\tb\tc\td\te\nB\tBeta\tf\tg\th\ti\tj\n'),
    })
  await click('运行分析')
  await wait()
  assert.deepEqual((await metrics()).slice(0, 3), ['6', '10', '2'])
  await app.getByLabel('物种', { exact: true }).selectOption('human')
  await click('清空')
  await app
    .getByLabel('基因表文件')
    .setInputFiles({
      name: 'genes.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from('gene\nCDK1\nCCNB1\nCCNB2\nCDC20\nMKI67\nBUB1\nAURKA\nAURKB\nPLK1\nTOP2A\n'),
    })
  await click('运行分析')
  await wait()
  assert.deepEqual((await metrics()).slice(0, 3), ['9', '11,513', '2,156'])
  assert((await app.locator('.pl-evidence').innerText()).includes('R-HSA-2500257'))
  await download('导出 Excel', 'ora.xlsx')
  await click('载入示例')
  await wait()
  await click('方法与版本')
  await click('关闭')
  if (!host)
    for (const width of [320, 360, 390, 500, 650, 768, 831, 880, 920, 1024, 1110, 1230, 1440, 1920]) {
      await p.setViewportSize({ width, height: 960 })
      const box = await app.evaluate((e) => [e.scrollWidth, e.clientWidth])
      assert(box[0] <= box[1] + 1, 'overflow ' + width + ' ' + box)
      if ([390, 920].includes(width)) await shot('width-' + width)
    }
  if (!host) assert.deepEqual(remote, [])
  assert.deepEqual(errors, [])
  writeFileSync(
    out + '/check.json',
    JSON.stringify({ host, errors, externalOrigins: [...new Set(remote)], ok: true }, null, 2),
  )
  console.log(
    'PASS · DSH host',
    host,
    '· figures, 3 modes, 2 species, GO, GMT, file import, audit, search and four downloads',
  )
} catch (e) {
  if (p) {
    await p.screenshot({ path: out + '/debug.png' }).catch(() => {})
    console.log(safe(await p.locator('body').innerText()).slice(0, 680))
  }
  console.error(safe(e.stack).slice(0, 1250))
  process.exitCode = 1
} finally {
  await browser?.close()
  server?.kill()
}
