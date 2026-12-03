#!/usr/bin/env node
/**
 * 在「npm 线上包」与「本地 tarball」两种依赖形态之间切换，用于验证两条消费链路。
 *
 *   npm run pkg:npm     -> "@hnanai/hn-ui": "^<registry 最新版本>"   走 npm 安装
 *   npm run pkg:local   -> "@hnanai/hn-ui": "file:../packages/hn-ui/xxx.tgz"  走本地打包产物
 *
 * 切换后会自动执行 npm install，并同步更新 package-lock.json。
 * 注意：本地验证结束后请执行 `npm run pkg:npm` 切回，保证仓库默认状态可被他人直接安装。
 */
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pkgPath = resolve(root, 'package.json')
const libPkgPath = resolve(root, '../packages/hn-ui/package.json')
const libDir = resolve(root, '../packages/hn-ui')

const mode = process.argv[2]
if (!['npm', 'local'].includes(mode)) {
  console.error('用法: node scripts/switch-pkg.mjs <npm|local>')
  process.exit(1)
}

if (!existsSync(libPkgPath)) {
  console.error(`找不到组件库源码包: ${libPkgPath}`)
  process.exit(1)
}

const lib = JSON.parse(readFileSync(libPkgPath, 'utf8'))
const tgzName = `${lib.name.replace(/^@/, '').replace('/', '-')}-${lib.version}.tgz`
const localPath = resolve(libDir, tgzName)

let target
if (mode === 'local') {
  if (!existsSync(localPath)) {
    console.error(`找不到本地 tarball: ${localPath}`)
    console.error('请先在仓库根目录执行: pnpm pack')
    process.exit(1)
  }
  target = `file:../packages/hn-ui/${tgzName}`
} else {
  let published = lib.version
  try {
    published = execSync('npm view @hnanai/hn-ui version', { encoding: 'utf8' }).trim()
  } catch {
    console.warn('查询 registry 版本失败，回退到本地源码版本')
  }
  target = `^${published}`
}

const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
const previous = pkg.dependencies['@hnanai/hn-ui']
pkg.dependencies['@hnanai/hn-ui'] = target
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)

// npm 会复用 lock 中同版本的 resolved 记录，导致在 file:/registry 之间切换时
// 实际安装来源不跟着变，因此这里主动丢弃该条记录
const lockPath = resolve(root, 'package-lock.json')
if (existsSync(lockPath)) {
  const lock = JSON.parse(readFileSync(lockPath, 'utf8'))
  if (lock.packages?.['node_modules/@hnanai/hn-ui']) {
    delete lock.packages['node_modules/@hnanai/hn-ui']
    writeFileSync(lockPath, `${JSON.stringify(lock, null, 2)}\n`)
  }
}

rmSync(resolve(root, 'node_modules/@hnanai/hn-ui'), { recursive: true, force: true })

console.log(`@hnanai/hn-ui: ${previous} -> ${target}`)
console.log('正在安装依赖...')
execSync('npm install', { cwd: root, stdio: 'inherit' })
console.log(`\n完成。当前依赖来源: ${mode === 'npm' ? 'npm registry' : '本地 tarball'}`)
