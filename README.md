# hnanai-ui-demo

`@hnanai/hn-ui` 的**业务消费示例**：一个独立的 Vue 3 + Vite 应用，通过 npm 安装组件库并实际使用。

这个仓库存在的意义是验证组件库的**最后一公里**：包发布出去之后，别人 `npm i` 下来能不能真的用。

## 快速开始

```bash
npm install
npm run dev      # http://localhost:5190
```

## 它验证了什么

| 验证项 | 说明 |
| --- | --- |
| 包可安装 | `npm ls @hnanai/hn-ui` 能正确解析到 `0.1.0` |
| 类型可用 | `npm run build` 前置 `vue-tsc --noEmit` 通过，说明包内 `dist/index.d.ts` 被正确解析 |
| 样式可用 | 引入 `@hnanai/hn-ui/style.css` 后组件有正确外观（按钮渐变、输入框边框等） |
| 全量注册 | `app.use(HnUi)` 后模板中可直接使用 `<HnButton />` 等标签 |
| 按需引入 | `import { HnButton, HnTag } from '@hnanai/hn-ui'` 同样可用 |
| 交互正常 | `v-model`、`@click`、`@close`、`@change` 事件链路正常 |
| 主题可定制 | 覆写 `--hn-*` CSS 变量即可换肤，无需改组件代码 |

## 消费方式

```ts
// src/main.ts —— 方式一：全量注册
import { createApp } from 'vue'
import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'
import App from './App.vue'

createApp(App).use(HnUi).mount('#app')
```

```vue
<!-- src/App.vue —— 方式二：按需引入 -->
<script setup lang="ts">
import { HnButton, HnTag } from '@hnanai/hn-ui'
</script>
```

## 依赖来源

```jsonc
// 组件库发布前：使用本地 tarball（内容与线上包完全一致）
"@hnanai/hn-ui": "file:../packages/hn-ui/hnanai-hn-ui-0.1.0.tgz"

// 组件库发布后：改为线上版本号
"@hnanai/hn-ui": "^0.1.0"
```

> 本仓库作为独立项目，正常使用时应指向线上版本：
>
> ```bash
> npm i @hnanai/hn-ui@latest
> ```

## 相关仓库

- 组件库本体（含文档站）：<https://github.com/hnanai/hnanai-ui>
- npm 包：<https://www.npmjs.com/package/@hnanai/hn-ui>

## License

MIT
