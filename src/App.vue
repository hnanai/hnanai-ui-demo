<script setup lang="ts">
import { computed, ref } from 'vue'
// 方式二：按需引入（与全量注册并存，验证两种消费方式都能工作）
import { HnButton, HnTag } from '@hnanai/hn-ui'

const taskName = ref('')
const tasks = ref<string[]>(['接入组件库', '验证全量注册'])
const submitting = ref(false)
const lastAction = ref('点击任意按钮查看事件反馈')

const primaryColor = ref('#2f6bff')

const total = computed(() => tasks.value.length)

function addTask() {
  const name = taskName.value.trim()
  if (!name) {
    lastAction.value = '任务名称为空，已忽略'
    return
  }
  submitting.value = true
  window.setTimeout(() => {
    tasks.value.push(name)
    taskName.value = ''
    submitting.value = false
    lastAction.value = `已添加任务：${name}`
  }, 500)
}

function removeTask(task: string) {
  tasks.value = tasks.value.filter((item) => item !== task)
  lastAction.value = `已移除任务：${task}`
}

function reset() {
  tasks.value = ['接入组件库', '验证全量注册']
  taskName.value = ''
  lastAction.value = '已重置示例数据'
}
</script>

<template>
  <header class="page-header">
    <div>
      <h1 class="page-title">Hn UI 业务消费示例</h1>
      <p class="page-subtitle">
        本页面通过 <code>npm i @hnanai/hn-ui</code>（本地 tarball 等价形式）安装组件库，
        使用 <code>app.use(HnUi)</code> 全量注册 + 按需引入两种方式渲染，验证发布包可被真实业务直接消费。
      </p>
    </div>
    <HnTag type="success">tarball 安装成功</HnTag>
  </header>

  <div class="stack">
    <div class="grid-2">
      <HnCard title="全量注册 · 表单联动" subtitle="HnInput + HnButton + HnTag 组合">
        <div class="form-grid">
          <div>
            <label class="field-label" for="task-name">任务名称</label>
            <HnInput
              id="task-name"
              v-model="taskName"
              placeholder="例如：发布 v0.1.0"
              clearable
              @change="lastAction = '输入框 change 事件触发'"
            />
          </div>
          <div class="row">
            <HnButton type="primary" :loading="submitting" @click="addTask">
              {{ submitting ? '添加中' : '添加任务' }}
            </HnButton>
            <HnButton @click="reset">重置</HnButton>
            <span class="muted">共 {{ total }} 项</span>
          </div>
          <div class="task-list">
            <HnTag
              v-for="task in tasks"
              :key="task"
              type="primary"
              closable
              @close="removeTask(task)"
            >
              {{ task }}
            </HnTag>
            <HnTag v-if="tasks.length === 0" size="small">暂无任务</HnTag>
          </div>
          <div class="result-line">
            <span>事件反馈：</span>
            <strong>{{ lastAction }}</strong>
          </div>
        </div>
      </HnCard>

      <HnCard title="按需引入 · 按钮矩阵" subtitle="从 @hnanai/hn-ui 具名导入 HnButton">
        <div class="stack">
          <div class="row">
            <HnButton
              v-for="item in ['default', 'primary', 'success', 'warning', 'danger'] as const"
              :key="item"
              :type="item"
              size="small"
              @click="lastAction = `点击了 ${item} 按钮`"
            >
              {{ item }}
            </HnButton>
          </div>
          <div class="row">
            <HnButton size="small">small</HnButton>
            <HnButton size="medium">medium</HnButton>
            <HnButton size="large">large</HnButton>
          </div>
          <div class="row">
            <HnButton disabled>禁用</HnButton>
            <HnButton type="primary" loading>提交中</HnButton>
            <HnButton type="success" round>胶囊</HnButton>
          </div>
          <HnButton type="primary" block>块级按钮</HnButton>
          <p class="muted">
            以上标签均来自包的 <code>dist/hn-ui.es.js</code>，类型来自 <code>dist/index.d.ts</code>。
          </p>
        </div>
      </HnCard>
    </div>

    <HnCard title="主题变量覆写" subtitle="只改 --hn-* 变量即可换肤，无需改动组件代码">
      <div class="stack">
        <div class="row">
          <span class="muted">选择主色：</span>
          <button
            v-for="color in ['#2f6bff', '#12b76a', '#f79009', '#7c3aed']"
            :key="color"
            :style="{ width: '26px', height: '26px', borderRadius: '50%', background: color, border: primaryColor === color ? '2px solid #1f2329' : '2px solid transparent', cursor: 'pointer' }"
            :aria-label="`切换主色为 ${color}`"
            @click="primaryColor = color"
          />
          <code class="muted">{{ primaryColor }}</code>
        </div>
        <div
          class="row"
          :style="{
            '--hn-color-primary': primaryColor,
            '--hn-color-primary-hover': primaryColor,
            '--hn-color-primary-active': primaryColor,
            '--hn-color-primary-soft': primaryColor + '1f',
          }"
        >
          <HnButton type="primary">跟随变量的按钮</HnButton>
          <HnTag type="primary">跟随变量的标签</HnTag>
          <HnInput placeholder="边框也跟随" style="max-width: 200px" />
        </div>
      </div>
    </HnCard>

    <HnCard title="安装信息" subtitle="当前消费的包版本与解析路径">
      <div class="stack">
        <div class="row row--between">
          <span class="muted">包名 / 版本</span>
          <code>@hnanai/hn-ui@0.1.0</code>
        </div>
        <div class="row row--between">
          <span class="muted">安装来源</span>
          <code>file:../packages/hn-ui/hnanai-hn-ui-0.1.0.tgz</code>
        </div>
        <div class="row row--between">
          <span class="muted">注册方式</span>
          <code>app.use(HnUi) + 具名导入</code>
        </div>
      </div>
    </HnCard>
  </div>
</template>
