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
    await p.waitForTimeout(260)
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
  const hits = app.locator('.pl-hit')
  await hits.nth(1).hover()
  await app.getByRole('tooltip').waitFor()
  await hits.first().focus()
  await p.keyboard.press('ArrowDown')
  await p.keyboard.press('Enter')
  assert.match(await app.locator('.pl-name').innerText(), /Cell Cycle Checkpoints/)
  await app.getByLabel('气泡图横轴').selectOption('ratio')
  assert.match(await app.locator('.pl-figure').textContent(), /GeneRatio/)
  await app.getByLabel('气泡图横轴').selectOption('fold')
  await click('放大图表')
  await app.locator('dialog[open]').waitFor()
  await click('加入对比')
  await hits.first().click()
  assert.match(await app.locator('.pl-compare').textContent(), /Jaccard/)
  await shot('compare')
  await click('结束对比')
  await app.locator('.pl-genes button.pl-chip').first().click()
  await app.locator('.pl-condition button.pl-chip').waitFor()
  await click('重置筛选')
  await p.keyboard.press('Escape')
  await app.locator('.pl-focus').waitFor({ state: 'detached' })
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('aria-label')), '放大图表')
  await click('仅查看显著条目')
  assert.equal(await app.getByLabel('条目范围').inputValue(), 'sig')
  assert.match(await app.locator('.pl-pager').textContent(), /72/)
  await click('重置筛选')
  await click('富集图')
  await click('通路网络')
  assert.equal(await app.locator('[data-node]').count(), 10)
  const edges = app.locator('[data-edge]')
  assert.equal(await edges.count(), 38)
  await shot('network')
  await click('放大图表')
  await app.locator('[data-index]').nth(1).click()
  assert.match(await app.locator('.pl-name').innerText(), /Cell Cycle Checkpoints/)
  await app.locator('[data-node]').nth(1).hover()
  assert(await app.locator('[data-transient=true]').count())
  await shot('network-expanded')
  const threshold = app.getByLabel('网络相似度阈值')
  await threshold.focus()
  await p.keyboard.press('End')
  assert((await edges.count()) < 38)
  await p.keyboard.press('Home')
  assert((await edges.count()) >= 38)
  await click('退出放大')
  await click('气泡图')
  await hits.first().click()
  await app.getByLabel('精简相似条目').check()
  assert((await app.locator('.pl-hint').innerText()).includes('Jaccard'))
  await app.getByLabel('精简相似条目').uncheck()
  await app.locator('.pl-related summary').click()
  await app.locator('.pl-related button').first().click()
  assert.deepEqual(await metrics(), ['24', '11,513', '2,156', '72'])
  await app.locator('.pl-hit').first().click()
  await click('条形图')
  await shot('bar')
  await click('基因矩阵')
  await hits.nth(1).hover()
  await app.locator('[data-transient=tooltip]').waitFor()
  await shot('matrix')
  await click('通路网络')
  await download('SVG', 'network.svg')
  assert.doesNotMatch(readFileSync(out + '/network.svg', 'utf8'), /data-transient|tabindex=/)
  await click('查看所有检验条目')
  await app.getByLabel('搜索结果').fill('R-HSA-1059683')
  await app.locator('.pl-table-link').first().click()
  assert.equal(await app.locator('.pl-figure').count(), 0)
  assert.match(await app.locator('.pl-nothing').textContent(), /没有命中基因/)
  await click('重置筛选')
  await click('输入核对')
  await click('需复核')
  assert((await app.locator('table').innerText()).includes('MKI67'))
  await click('结果表')
  await app.getByLabel('搜索结果').fill('R-HSA-69306')
  assert.equal(await app.locator('tbody tr').count(), 1)
  async function download(label, file) {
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
  const cursor = app.getByRole('slider')
  await cursor.focus()
  await p.keyboard.press('Home')
  await p.keyboard.press('ArrowRight')
  assert.equal(await cursor.getAttribute('aria-valuenow'), '2')
  await p.keyboard.press('Enter')
  await cursor.blur()
  await download('SVG', 'curve.svg')
  assert.doesNotMatch(readFileSync(out + '/curve.svg', 'utf8'), /data-transient|role="slider"/)
  await download('PNG', 'curve.png')
  await download('导出 Excel', 'ranked.xlsx')
  await click('放大图表')
  await cursor.focus()
  await p.keyboard.press('ArrowLeft')
  await p.keyboard.press('Escape')
  assert.equal(await app.locator('.pl-focus[open]').count(), 1)
  await p.keyboard.press('Escape')
  await app.locator('.pl-focus').waitFor({ state: 'detached' })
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
  await app.getByLabel('导入 GMT文件').setInputFiles({
    name: 'test.gmt',
    mimeType: 'text/plain',
    buffer: Buffer.from('A\tAlpha\ta\tb\tc\td\te\nB\tBeta\tf\tg\th\ti\tj\n'),
  })
  await click('运行分析')
  await wait()
  assert.deepEqual((await metrics()).slice(0, 3), ['6', '10', '2'])
  await app.getByLabel('物种', { exact: true }).selectOption('human')
  await click('清空')
  await app.getByLabel('基因表文件').setInputFiles({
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
  await click('清空')
  const dataTransfer = await p.evaluateHandle(() => {
    const dt = new DataTransfer()
    dt.items.add(
      new File(['CDK1 CCNB1 CCNB2 CDC20 MKI67 BUB1 AURKA AURKB PLK1 TOP2A'], 'genes.txt', { type: 'text/plain' }),
    )
    return dt
  })
  await app.locator('.pl-input').first().dispatchEvent('dragover', { dataTransfer })
  await app.locator('.pl-drop').waitFor()
  await app.locator('.pl-input').first().dispatchEvent('drop', { dataTransfer })
  await app.locator('.pl-file').waitFor()
  await app.locator('.pl-file button').focus()
  await p.keyboard.press('Control+Enter')
  await wait()
  assert.equal((await metrics())[0], '9')
  const bg = 'CDK1 CCNB1 CCNB2 CDC20 MKI67 BUB1 AURKA AURKB PLK1 TOP2A TP53 EGFR AKT1 AKT2 CDK2 CDKN2A BRAF GAPDH'
  await app.getByLabel('背景基因', { exact: true }).selectOption('custom')
  await app.getByLabel('可测背景', { exact: true }).fill(bg)
  await click('运行分析')
  await wait()
  assert.equal((await metrics())[1], '18')
  await click('基因列表')
  assert.equal((await metrics())[1], '18')
  assert.match(await app.locator('.pl-summary').textContent(), /自定义背景/)
  await click('收起分析设置')
  await click('展开分析设置')
  await click('预排序')
  assert.match(await app.locator('.pl-file').first().textContent(), /ranked.xlsx/)
  await click('差异表')
  assert.equal(await btn('下调').getAttribute('aria-pressed'), 'true')
  await click('基因列表')
  assert.equal((await metrics())[1], '18')
  assert.equal(await app.getByLabel('可测背景', { exact: true }).inputValue(), bg)
  await app.getByLabel('背景基因', { exact: true }).selectOption('library')
  await app.getByLabel('背景基因', { exact: true }).selectOption('custom')
  assert.equal(await app.getByLabel('可测背景', { exact: true }).inputValue(), bg)
  await click('载入示例')
  await wait()
  await click('返回我的输入')
  assert.equal(await app.getByLabel('可测背景', { exact: true }).inputValue(), bg)
  await app.locator('.pl-controls summary').click()
  await click('清除会话数据')
  await click('取消')
  assert.equal(await app.getByLabel('可测背景', { exact: true }).inputValue(), bg)
  await click('清除会话数据')
  await click('确认清除')
  assert.equal(await btn('恢复上次输入与结果').count(), 0)
  assert.equal(await app.locator('.pl-file').count(), 0)
  await click('预排序')
  assert.equal(await app.locator('.pl-file').count(), 0)
  await click('基因列表')
  await app.locator('.pl-controls summary').click()
  await click('载入示例')
  await wait()
  await p.setViewportSize({ width: host ? 1280 : 920, height: 800 })
  await app.locator('.pl-toolbar').waitFor()
  await app.evaluate((el) => (el.scrollTop = 0))
  await shot('compact')
  await click('放大图表')
  await app.getByLabel('图表缩放').selectOption('150')
  assert(await app.locator('.pl-plot').evaluate((el) => el.scrollWidth > el.clientWidth))
  await app.getByLabel('图表缩放').selectOption('fit')
  assert(await app.locator('.pl-plot').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
  await click('退出放大')
  if (!host) {
    await p.setViewportSize({ width: 375, height: 810 })
    await app.locator('.pl-plot.pl-slim').waitFor()
    await click('放大图表')
    await shot('narrow')
    await download('SVG', 'narrow.svg')
    assert.match(readFileSync(out + '/narrow.svg', 'utf8'), /viewBox="0 0 382 /)
    await click('条形图')
    await download('PNG', 'narrow-bar.png')
    await click('气泡图')
    await click('退出放大')
  }
  if (!host)
    for (const width of [320, 360, 390, 500, 650, 768, 831, 880, 920, 1024, 1110, 1230, 1440, 1920]) {
      await p.setViewportSize({ width, height: 960 })
      await p.waitForTimeout(140)
      assert(
        await app.locator('.pl-plot').evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
        'cropped chart ' + width,
      )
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
    '· figures, 3 modes, 2 species, GO, GMT, import, audit, export, drafts, background, keyboard and zoom',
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
