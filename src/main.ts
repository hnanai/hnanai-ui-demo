import { createApp } from 'vue'
import HnUi from '@hnanai/hn-ui'
import '@hnanai/hn-ui/style.css'

import App from './App.vue'
import './style.css'

const app = createApp(App)

// 方式一：全量注册组件库
app.use(HnUi)

app.mount('#app')
