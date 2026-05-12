# dialog-provider

一个声明式的 Vue 3 对话框管理库。以完全类型安全的方式编程式管理对话框。

## 安装

```bash
npm install dialog-provider
# 或
pnpm add dialog-provider
```

## 使用

### 1. 用 `DialogProvider` 包裹应用

```vue
<!-- App.vue -->
<script setup lang="ts">
import { DialogProvider } from 'dialog-provider'
</script>

<template>
  <DialogProvider>
    <RouterView />
  </DialogProvider>
</template>
```

### 2. 创建对话框组件

```vue
<!-- MyDialog.vue -->
<script setup lang="ts">
import { useDialogInstance } from 'dialog-provider'

const dialog = useDialogInstance()

defineProps<{
  modelValue: boolean
  title?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="overlay" @click.self="emit('update:modelValue', false)">
      <div class="modal">
        <h3>{{ title }}</h3>
        <slot />
        <button @click="dialog.close()">关闭</button>
      </div>
    </div>
  </Teleport>
</template>
```

### 3. 在任何地方调用对话框

```vue
<!-- SomePage.vue -->
<script setup lang="ts">
import { useDialog } from 'dialog-provider'
import MyDialog from './MyDialog.vue'

const { instance } = useDialog(MyDialog)
</script>

<template>
  <button @click="instance.setProps({ title: '你好' }).show()">
    打开对话框
  </button>
</template>
```

## API

### `DialogProvider`

根组件，必须包裹你的应用。它会渲染通过 `useDialog` 注册的懒加载对话框，并管理其生命周期。

### `useDialog<T>(Component: T)`

创建一个与当前组件生命周期绑定的响应式对话框实例。

| 返回值 | 类型 | 说明 |
|--------|------|------|
| `instance` | `DialogInstance<T>` | 响应式对话框实例 |

实例在组件挂载时自动注册，卸载时自动注销。

### `DialogInstance<T>`

| 方法 / 属性 | 说明 |
|-------------|------|
| `.show()` | 打开对话框，返回 `this` |
| `.close()` | 关闭对话框，返回 `this` |
| `.setProps(props)` | 设置对话框属性，返回 `this` |
| `.props` | 传递给对话框组件的当前属性 |
| `.children` | 传递给对话框的插槽内容 |
| `.visible` | 对话框当前是否可见 |
| `.lazy` | 是否懒渲染（默认 `true`） |

### `useDialogInstance()`

在对话框组件内部注入当前 `DialogInstance`。适合在对话框内直接调用 `close()` 或读取实例状态。

如果在 `dialog-provider` 渲染的对话框之外使用，会抛出错误。

## 类型安全

属性和插槽基于对话框组件类型参数获得完整的类型推导：

```ts
const { instance } = useDialog(MyDialog)
instance.setProps({ title: 'foo' }) // 自动补全 & 类型检查
```
