# AI Image Editor - 核心功能实现指南

## ✅ 已实现的功能

### 1. **图片上传功能**
- 点击 "Add Image" 按钮上传图片
- 支持所有常见图片格式（JPG、PNG、GIF 等）
- 上传后可预览图片
- 支持更换图片

### 2. **文本提示词输入**
- Main Prompt 文本框用于输入编辑提示词
- 支持中文和英文提示
- 例如："将背景改成蓝色"、"增加光线效果"等

### 3. **API 集成**
- 已集成 Gemini 2.5 Flash Image (Nano Banana) API
- 使用 OpenRouter 作为 API 代理
- API 密钥存储在 `.env.local` 文件中

### 4. **图片处理与输出**
- 点击 "Generate Now" 按钮发送请求
- 后端接收图片和提示词
- 调用 Gemini API 处理图片
- 返回结果在 Output Gallery 显示
- 支持下载生成的图片

---

## 🚀 项目结构

### 新增文件

```
app/
├── editor/
│   └── page.tsx              # 编辑器页面
├── api/
│   └── generate-image/
│       └── route.ts          # 后端 API 路由

components/
└── image-editor.tsx          # 编辑器主组件

.env.local                     # 环境变量配置（API 密钥）
```

---

## 📋 使用说明

### 在浏览器中打开编辑器

1. 点击首页的 "Start Editing" 按钮
2. 或直接访问 `http://localhost:3000/editor`

### 编辑图片的步骤

1. **上传图片**
   - 点击 "Add Image" 按钮
   - 选择本地图片文件
   - 图片将在左侧面板显示

2. **输入提示词**
   - 在 "Main Prompt" 文本框输入编辑指令
   - 示例提示词：
     - "增加亮度和对比度"
     - "改变图片色调为温暖"
     - "模糊背景"
     - "增加饱和度"

3. **生成图片**
   - 确保已上传图片和输入提示词
   - 点击 "Generate Now" 按钮
   - 等待 API 处理（通常需要几秒钟）
   - 生成的结果会在右侧 Output Gallery 显示

4. **下载结果**
   - 点击 "下载图片" 按钮保存到本地

---

## 🔧 API 配置详情

### API 信息
- **模型**: google/gemini-2.5-flash-image
- **平台**: OpenRouter
- **文档**: https://openrouter.ai/google/gemini-2.5-flash-image/api

### 环境变量
编辑 `.env.local` 文件：

```env
NEXT_PUBLIC_OPENROUTER_API_KEY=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
```

> ⚠️ **安全提示**: 不要将 API 密钥提交到公开仓库。添加 `.env.local` 到 `.gitignore` 中。

### API 调用流程

```
用户上传图片 + 输入提示词
         ↓
    前端组件 (ImageEditor)
         ↓
    后端 API 路由 (/api/generate-image)
         ↓
    OpenRouter API (Gemini 2.5 Flash)
         ↓
    处理结果返回
         ↓
    Output Gallery 显示
```

---

## 🎨 组件说明

### ImageEditor 组件 (`components/image-editor.tsx`)

**主要功能**:
- 图片上传和预览
- 提示词输入
- 加载状态管理
- 错误处理和提示

**关键状态**:
- `uploadedImage`: 上传的图片数据
- `prompt`: 用户输入的提示词
- `outputImage`: 生成的图片结果
- `loading`: 处理中状态
- `error`: 错误信息

### API 路由 (`app/api/generate-image/route.ts`)

**功能**:
1. 接收前端的 POST 请求
2. 验证输入数据
3. 调用 Gemini API
4. 处理响应并返回结果
5. 错误处理

**请求格式**:
```json
{
  "imageData": "data:image/jpeg;base64,...",
  "prompt": "编辑提示词"
}
```

**响应格式**:
```json
{
  "success": true,
  "message": "API 返回的处理结果",
  "imageUrl": "生成的图片数据"
}
```

---

## ✨ 特性亮点

✅ **用户友好界面**
- 简洁的两列布局（输入/输出）
- 清晰的操作流程
- 实时反馈和错误提示

✅ **健壮的错误处理**
- 文件验证（仅接受图片）
- 必填字段检查
- API 错误捕捉和友好提示

✅ **性能优化**
- Base64 格式优化处理
- 异步 API 调用
- 防止重复提交

✅ **可访问性**
- 无障碍按钮设计
- 禁用状态管理
- Loading 动画反馈

---

## 🐛 常见问题

### Q: 上传图片后无法生成？
**A**: 
- 确保 API 密钥正确配置在 `.env.local`
- 检查网络连接
- 查看浏览器控制台的错误信息

### Q: API 返回错误？
**A**:
- 确认 API 密钥有效
- 检查图片格式是否正确
- 确保提示词不为空
- 查看 OpenRouter 账户的额度

### Q: 如何修改 API 密钥？
**A**: 编辑 `.env.local` 文件，修改 `NEXT_PUBLIC_OPENROUTER_API_KEY` 值，然后重启开发服务器。

### Q: 生成的图片在哪里保存？
**A**: 点击 "下载图片" 按钮会自动下载到浏览器的下载目录。

---

## 📚 相关资源

- [OpenRouter API 文档](https://openrouter.ai/api/v1)
- [Gemini 2.5 Flash Image](https://openrouter.ai/google/gemini-2.5-flash-image/api)
- [OpenAI SDK 文档](https://github.com/openai/node-sdk)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)

---

## 🔄 后续可能的改进

- [ ] 支持多张图片批量处理
- [ ] 添加图片编辑历史记录
- [ ] 实现图片对比功能
- [ ] 添加更多高级提示词模板
- [ ] 集成其他 AI 模型
- [ ] 用户账户和图片保存功能
- [ ] 实时处理进度显示

---

**创建时间**: 2026年1月8日  
**最后更新**: 2026年1月8日
