'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, Download, Loader2, Image as ImageIcon } from 'lucide-react'
import { toast } from 'sonner'

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB')
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setEnhancedImage(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const enhanceImage = async () => {
    if (!selectedImage && !imageUrl) {
      toast.error('Please upload an image or provide an image URL')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/enhance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: imageUrl || selectedImage,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setEnhancedImage(data.enhancedImageUrl)
        if (data.note) {
          toast.success(data.note)
        } else {
          toast.success('Image enhanced successfully!')
        }
      } else {
        toast.error(data.error || 'Failed to enhance image')
      }
    } catch (error) {
      toast.error('Error enhancing image')
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const downloadImage = () => {
    if (enhancedImage) {
      const link = document.createElement('a')
      link.href = enhancedImage
      link.download = 'enhanced-image.jpg'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const resetAll = () => {
    setSelectedImage(null)
    setEnhancedImage(null)
    setImageUrl('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent animate-pulse">
            HD GENERATE JAY
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto bg-white/5 backdrop-blur-sm p-4 rounded-lg border border-white/10">
            tingkatkan kualitas foto mu menggunakan teknologi web disini cepat dan mudah digunakan
          </p>
        </div>

        {/* Main Content */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
          <CardContent className="space-y-6">
            {/* Input Section */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-purple-200">
                  Input Foto Dengan Url Atau Png
                </label>
                
                {/* URL Input */}
                <div className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      placeholder="Enter image URL..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder-gray-300 backdrop-blur-sm focus:border-purple-400 focus:ring-purple-400/20"
                    />
                  </div>
                  
                  <div className="text-center text-purple-200">OR</div>
                  
                  {/* File Upload */}
                  <div className="flex flex-col items-center">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="cursor-pointer bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30 border-2 border-dashed border-purple-400/50 rounded-lg p-8 transition-all duration-300 w-full text-center backdrop-blur-sm"
                    >
                      <Upload className="w-12 h-12 mx-auto mb-4 text-purple-300" />
                      <p className="text-purple-200">Click to upload image</p>
                      <p className="text-purple-300 text-sm mt-2">PNG, JPG, GIF up to HD</p>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Preview */}
            {(selectedImage || imageUrl) && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-purple-200">Original Image</h3>
                <div className="relative rounded-lg overflow-hidden bg-white/5 backdrop-blur-sm border border-purple-400/30 shadow-lg">
                  <img
                    src={imageUrl || selectedImage}
                    alt="Original"
                    className="w-full h-auto max-h-96 object-contain"
                  />
                </div>
              </div>
            )}

            {/* Enhanced Image */}
            {enhancedImage && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-green-300">Enhanced Image</h3>
                <div className="relative rounded-lg overflow-hidden bg-white/5 backdrop-blur-sm border border-green-400/30 shadow-lg">
                  <img
                    src={enhancedImage}
                    alt="Enhanced"
                    className="w-full h-auto max-h-96 object-contain"
                  />
                </div>
                <Button
                  onClick={downloadImage}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Enhanced Image
                </Button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={enhanceImage}
                disabled={isLoading || (!selectedImage && !imageUrl)}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Proses'
                )}
              </Button>
              
              {(selectedImage || enhancedImage || imageUrl) && (
                <Button
                  onClick={resetAll}
                  variant="outline"
                  className="border-purple-400/50 text-purple-200 hover:bg-purple-600/20 backdrop-blur-sm"
                >
                  Reset
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-purple-200 text-sm">
          <p>© 2025 HD GENERATE JAY - All Rights Reserved</p>
        </div>
      </div>
    </div>
  )
}