'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, Sparkles, Loader2, AlertCircle } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Alert, AlertDescription } from '@/components/ui/alert'

export function ImageEditor() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState('')
  const [outputImage, setOutputImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleAddImage = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('请选择有效的图片文件')
        toast({
          title: '错误',
          description: '请选择有效的图片文件',
          variant: 'destructive',
        })
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        setError(null)
        toast({
          title: '成功',
          description: '图片上传成功',
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerateImage = async () => {
    if (!uploadedImage) {
      setError('请先上传图片')
      toast({
        title: '错误',
        description: '请先上传图片',
        variant: 'destructive',
      })
      return
    }

    if (!prompt.trim()) {
      setError('请输入编辑提示词')
      toast({
        title: '错误',
        description: '请输入编辑提示词',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageData: uploadedImage,
          prompt: prompt,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || '图片生成失败')
      }

      const data = await response.json()
      setOutputImage(data.imageUrl)
      toast({
        title: '成功',
        description: '图片生成成功！',
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '图片生成失败'
      setError(errorMessage)
      toast({
        title: '错误',
        description: errorMessage,
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2">AI Image Editor</h1>
          <p className="text-muted-foreground">使用自然语言提示词编辑您的图片</p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <Card>
            <CardHeader>
              <CardTitle>输入</CardTitle>
              <CardDescription>上传图片并输入编辑提示词</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Image Upload */}
              <div>
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block">图片上传</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <Button
                    onClick={handleAddImage}
                    variant="outline"
                    className="w-full gap-2"
                    disabled={loading}
                  >
                    <Upload className="h-4 w-4" />
                    {uploadedImage ? '更改图片' : 'Add Image'}
                  </Button>
                </div>

                {uploadedImage && (
                  <div className="relative rounded-lg border overflow-hidden bg-muted">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="w-full h-auto max-h-64 object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Main Prompt */}
              <div>
                <label className="text-sm font-medium mb-2 block">Main Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="输入您的编辑提示词，例如：将背景改成蓝色，增加更多光线..."
                  className="w-full min-h-24 px-3 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                  disabled={loading}
                />
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerateImage}
                disabled={loading || !uploadedImage || !prompt.trim()}
                className="w-full gap-2 bg-primary hover:bg-primary/90"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    生成中...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Now
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card>
            <CardHeader>
              <CardTitle>输出</CardTitle>
              <CardDescription>Output Gallery</CardDescription>
            </CardHeader>
            <CardContent>
              {outputImage ? (
                <div className="space-y-4">
                  <div className="relative rounded-lg border overflow-hidden bg-muted">
                    <img
                      src={outputImage}
                      alt="Generated"
                      className="w-full h-auto max-h-96 object-contain"
                    />
                  </div>
                  <Button
                    onClick={() => {
                      const a = document.createElement('a')
                      a.href = outputImage
                      a.download = `generated-${Date.now()}.png`
                      a.click()
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    下载图片
                  </Button>
                </div>
              ) : (
                <div className="h-64 rounded-lg border border-dashed border-muted-foreground/25 flex items-center justify-center bg-muted/50">
                  <div className="text-center">
                    <Sparkles className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      生成的图片将在此显示
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
