import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(request: NextRequest) {
  try {
    const { imageData, prompt } = await request.json()

    if (!imageData || !prompt) {
      return NextResponse.json(
        { error: '缺少必要参数：imageData 或 prompt' },
        { status: 400 }
      )
    }

    const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API 密钥未配置' },
        { status: 500 }
      )
    }

    const client = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: apiKey,
      defaultHeaders: {
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'AI Image Editor',
      },
    })

    // 提取 base64 数据
    let base64Data = imageData
    if (imageData.includes(',')) {
      base64Data = imageData.split(',')[1]
    }

    // 调用 Gemini 2.5 Flash Image API
    const response = await client.chat.completions.create({
      model: 'google/gemini-2.5-flash-image',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `请根据以下提示词编辑或处理这张图片：${prompt}\n请用中文回复。`,
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${base64Data}`,
              },
            },
          ],
        },
      ],
    })

    // 提取响应内容
    const content = response.choices[0].message.content
    
    if (!content) {
      return NextResponse.json(
        { error: '无法获取有效的 API 响应' },
        { status: 500 }
      )
    }

    // 返回生成结果
    return NextResponse.json({
      success: true,
      message: content,
      imageUrl: imageData, // 返回原始图片（Gemini 2.5 Flash 是分析模型，不生成图片）
    })
  } catch (error) {
    console.error('API 错误:', error)
    
    const errorMessage = error instanceof Error ? error.message : '未知错误'
    
    return NextResponse.json(
      { error: `API 调用失败: ${errorMessage}` },
      { status: 500 }
    )
  }
}
