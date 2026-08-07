import React, { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/store/useStore'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Textarea'
import { brailleTranslator } from '@/services/braille'
import { fileProcessor } from '@/services/fileProcessor'
import { exportService } from '@/services/export'
import { generateId } from '@/lib/utils'
import toast from 'react-hot-toast'
import {
  Languages,
  FileText,
  Mic,
  Image as ImageIcon,
  Copy,
  Download,
  Upload,
  X,
  Volume2,
  Hand,
} from 'lucide-react'
import type { TranslationMode, ExportFormat, FileUpload, Translation } from '@/types'
import { WordBreakdown } from '@/components/translation/WordBreakdown'
import { SignLanguageDetector } from '@/components/translation/SignLanguageDetector'

const Translate: React.FC = () => {
  const { t } = useTranslation()
  const {
    currentMode,
    setCurrentMode,
    inputText,
    setInputText,
    outputText,
    setOutputText,
    sourceLanguage,
    setSourceLanguage,
    targetLanguage,
    setTargetLanguage,
    addTranslation,
  } = useStore()

  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<FileUpload[]>([])
  const [isListening, setIsListening] = useState(false)
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null)
  const [showWordBreakdown, setShowWordBreakdown] = useState(true)

  // Initialize Speech Recognition
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        const recognitionInstance = new SpeechRecognition()
        recognitionInstance.continuous = false
        recognitionInstance.interimResults = false
        recognitionInstance.lang = sourceLanguage === 'en' ? 'en-US' : sourceLanguage

        recognitionInstance.onresult = (event: SpeechRecognitionEvent) => {
          const transcript = event.results[0][0].transcript
          setInputText(transcript)
          setIsListening(false)
          
          if (currentMode === 'voice-to-braille') {
            const braille = brailleTranslator.textToBraille(transcript, sourceLanguage)
            setOutputText(braille)
            toast.success(t('translate.voiceConverted', 'Voice converted to Braille!'))
          } else if (currentMode === 'speech-to-text') {
            setOutputText(transcript)
            toast.success(t('translate.speechTranscribed', 'Speech transcribed!'))
          }
        }

        recognitionInstance.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
          toast.error(t('translate.speechFailed', 'Speech recognition failed. Please try again.'))
        }

        recognitionInstance.onend = () => {
          setIsListening(false)
        }

        setRecognition(recognitionInstance)
      }
    }
  }, [sourceLanguage, currentMode, setInputText, setOutputText])

  const modes: { id: TranslationMode; label: string; icon: React.ComponentType<any> }[] = [
    { id: 'text-to-braille', label: t('translate.textToBraille'), icon: Languages },
    { id: 'braille-to-text', label: t('translate.brailleToText'), icon: FileText },
    { id: 'voice-to-braille', label: t('translate.voiceToBraille'), icon: Mic },
    { id: 'speech-to-text', label: t('translate.speechToText'), icon: Volume2 },
    { id: 'image-to-braille', label: t('translate.imageToBraille'), icon: ImageIcon },
    { id: 'file-translation', label: t('translate.fileTranslation'), icon: FileText },
    { id: 'sign-language-to-text', label: t('translate.signLanguageToText'), icon: Hand },
  ]

  const languages = [
    { code: 'en', name: t('languages.english', 'English') },
    { code: 'am', name: t('languages.amharic', 'አማርኛ') },
    { code: 'om', name: t('languages.oromo', 'Oromoo') },
    { code: 'ti', name: t('languages.tigrinya', 'ትግርኛ') },
    { code: 'aa', name: t('languages.afar', 'Afar') },
    { code: 'so', name: t('languages.somali', 'Soomaali') },
    { code: 'ar', name: t('languages.arabic', 'العربية') },
  ]

  const handleStartVoice = () => {
    if (!recognition) {
      toast.error(t('translate.speechNotSupported', 'Speech recognition is not supported in your browser'))
      return
    }

    if (isListening) {
      recognition.stop()
      setIsListening(false)
    } else {
      setIsListening(true)
      recognition.start()
      toast(t('translate.listening', 'Listening... Speak now'), { icon: '🎤' })
    }
  }

  const handleTranslate = async () => {
    if (currentMode === 'voice-to-braille' || currentMode === 'speech-to-text') {
      handleStartVoice()
      return
    }

    if (currentMode === 'image-to-braille') {
      toast(t('translate.uploadImageFile', 'Please upload an image file using the file upload area'), { icon: '📷' })
      return
    }

    if (!inputText.trim()) {
      toast.error(t('translate.enterTextToTranslate', 'Please enter text to translate'))
      return
    }

    setIsProcessing(true)
    try {
      let result = ''

      switch (currentMode) {
        case 'text-to-braille':
          result = brailleTranslator.textToBraille(inputText, sourceLanguage)
          break
        case 'braille-to-text':
          result = brailleTranslator.brailleToText(inputText)
          break
        default:
          result = inputText
      }

      setOutputText(result)

      // Save to history
      const translation: Translation = {
        id: generateId(),
        mode: currentMode,
        input: inputText,
        output: result,
        sourceLanguage,
        targetLanguage,
        timestamp: new Date(),
      }
      addTranslation(translation)

      toast.success(t('translate.translationCompleted', 'Translation completed!'))
    } catch (error) {
      toast.error(t('translate.translationFailed', 'Translation failed. Please try again.'))
      console.error(error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText)
    toast.success(t('translate.copiedToClipboard', 'Copied to clipboard!'))
  }

  const handleDownload = async (format: ExportFormat = 'txt') => {
    try {
      await exportService.export(format, outputText, 'translation')
      toast.success(t('translate.exportedAs', `Exported as ${format.toUpperCase()}!`, { format: format.toUpperCase() }))
    } catch (error) {
      toast.error(t('translate.exportFailed', 'Export failed'))
      console.error(error)
    }
  }

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    for (const file of acceptedFiles) {
      const fileUpload: FileUpload = {
        id: generateId(),
        file,
        type: file.type.startsWith('image/') ? 'image' : 
              file.name.endsWith('.pdf') ? 'pdf' :
              file.name.endsWith('.docx') ? 'docx' : 'txt',
        status: 'processing',
      }

      setUploadedFiles((prev) => [...prev, fileUpload])

      try {
        const processed = await fileProcessor.processFile(file)
        
        if (currentMode === 'image-to-braille' && file.type.startsWith('image/')) {
          // For image-to-braille, convert extracted text to Braille
          const braille = brailleTranslator.textToBraille(processed.text, sourceLanguage)
          setUploadedFiles((prev) =>
            prev.map((f) =>
              f.id === fileUpload.id
                ? { ...f, status: 'completed', result: braille }
                : f
            )
          )
          setInputText(processed.text)
          setOutputText(braille)
          
          // Save to history
          const translation: Translation = {
            id: generateId(),
            mode: 'image-to-braille',
            input: processed.text,
            output: braille,
            sourceLanguage,
            targetLanguage,
            timestamp: new Date(),
          }
          addTranslation(translation)
        } else {
          // For file translation
          const braille = brailleTranslator.textToBraille(processed.text, sourceLanguage)
          setUploadedFiles((prev) =>
            prev.map((f) =>
              f.id === fileUpload.id
                ? { ...f, status: 'completed', result: braille }
                : f
            )
          )
          setInputText(processed.text)
          setOutputText(braille)
        }
        
        toast.success(t('translate.processedFile', `Processed ${file.name}`, { filename: file.name }))
      } catch (error) {
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === fileUpload.id ? { ...f, status: 'error' } : f
          )
        )
        toast.error(t('translate.failedToProcess', `Failed to process ${file.name}`, { filename: file.name }))
      }
    }
  }, [sourceLanguage, setInputText, setOutputText, currentMode, targetLanguage, addTranslation])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
    },
  })

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('translate.title')}
        </h1>
      </div>

      {/* Mode Selector */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {modes.map((mode) => {
          const Icon = mode.icon
          return (
            <motion.button
              key={mode.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrentMode(mode.id)}
              className={`p-4 rounded-lg border-2 transition-all focus-visible-ring ${
                currentMode === mode.id
                  ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
              }`}
            >
              <div className="mx-auto mb-2 flex justify-center">
                <Icon size={24} />
              </div>
              <div className="text-sm font-medium">{mode.label}</div>
            </motion.button>
          )
        })}
      </div>

      {/* Language Selectors */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">{t('translate.sourceLanguage', 'Source Language')}</label>
          <select
            value={sourceLanguage}
            onChange={(e) => setSourceLanguage(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t('translate.targetLanguage', 'Target Language')}</label>
          <select
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* File Upload Area */}
      {(currentMode === 'file-translation' || currentMode === 'image-to-braille') && (
        <Card>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-lg font-medium mb-2">
              {isDragActive ? t('translate.dropFilesHere', 'Drop files here') : t('translate.dragDrop')}
            </p>
            <p className="text-sm text-gray-500">{t('translate.supportedFormats')}</p>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <FileText size={20} />
                    <div>
                      <div className="font-medium">{file.file.name}</div>
                      <div className="text-sm text-gray-500">{file.status}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Sign Language Detector */}
      {currentMode === 'sign-language-to-text' && (
        <SignLanguageDetector
          onTextDetected={(text) => {
            setInputText(text)
            // Auto-translate when text changes
            // Sign language always produces English letters, so use 'en' as source
            if (text) {
              try {
                // Sign language detection produces English letters (A-Z) and numbers (0-9)
                // Always translate to braille in the target language
                // The detected text is in English, but we translate it to braille
                const result = brailleTranslator.textToBraille(text, targetLanguage || 'en')
                setOutputText(result)
                
                // Save to history (throttle to avoid too many saves)
                const lastChar = text[text.length - 1]
                // Only save when a complete gesture is added (not on every frame)
                if (lastChar && /[A-Z0-9]/.test(lastChar)) {
                  const translation: Translation = {
                    id: generateId(),
                    mode: 'sign-language-to-text',
                    input: text,
                    output: result,
                    sourceLanguage: 'en', // Sign language is always English
                    targetLanguage,
                    timestamp: new Date(),
                  }
                  addTranslation(translation)
                }
              } catch (error) {
                console.error('Translation error:', error)
                toast.error(t('translate.signLanguageTranslationError', 'Error translating sign language'))
                setOutputText('')
              }
            } else {
              setOutputText('')
            }
          }}
          onError={(error) => {
            toast.error(t('translate.signLanguageError', 'Sign language detection error: {error}', { error: error.message }))
          }}
        />
      )}

      {/* Translation Workspace */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Input */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">{t('translate.input')}</h2>
            <Button variant="ghost" size="sm" onClick={() => setInputText('')}>
              {t('translate.clear', 'Clear')}
            </Button>
          </div>
          <Textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              currentMode === 'voice-to-braille' || currentMode === 'speech-to-text'
                ? t('translate.voiceInputPlaceholder', 'Click the microphone button to start voice input...')
                : currentMode === 'image-to-braille'
                ? t('translate.imagePlaceholder', 'Upload an image file to extract text and convert to Braille...')
                : currentMode === 'sign-language-to-text'
                ? t('translate.signLanguagePlaceholder', 'Use the sign language detector above to convert gestures to text...')
                : t('translate.enterText', 'Enter text to translate...')
            }
            className="min-h-[300px] font-mono"
            disabled={currentMode === 'voice-to-braille' || currentMode === 'speech-to-text' || currentMode === 'sign-language-to-text'}
          />
          <div className="mt-4 flex justify-end space-x-2">
            {(currentMode === 'voice-to-braille' || currentMode === 'speech-to-text') && (
              <Button
                onClick={handleStartVoice}
                variant={isListening ? 'danger' : 'primary'}
                disabled={!recognition}
              >
                <Mic size={16} className="mr-2" />
                {isListening ? t('translate.stopListening', 'Stop Listening') : t('translate.startVoiceInput', 'Start Voice Input')}
              </Button>
            )}
            <Button onClick={handleTranslate} isLoading={isProcessing}>
              {currentMode === 'voice-to-braille' || currentMode === 'speech-to-text'
                ? t('translate.convert', 'Convert')
                : currentMode === 'image-to-braille'
                ? t('translate.processImage', 'Process Image')
                : t('translate.translate')}
            </Button>
          </div>
        </Card>

        {/* Output */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">{t('translate.output')}</h2>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                <Copy size={16} className="mr-1" />
                {t('translate.copy', 'Copy')}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleDownload('txt')}>
                <Download size={16} className="mr-1" />
                {t('translate.download', 'Download')}
              </Button>
            </div>
          </div>
          <div className="min-h-[300px] p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <pre className="text-lg font-mono whitespace-pre-wrap break-words">
              {outputText || t('translate.translationWillAppear', 'Translation will appear here...')}
            </pre>
          </div>
          <div className="mt-4 flex space-x-2">
            <Button variant="outline" size="sm" onClick={() => handleDownload('brf')}>
              {t('translate.exportBRF', 'Export BRF')}
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleDownload('pdf')}>
              {t('translate.exportPDF', 'Export PDF')}
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleDownload('emboss')}>
              {t('translate.exportEmboss', 'Export Emboss')}
            </Button>
          </div>
        </Card>
      </div>

      {/* Word-by-Word Breakdown */}
      {outputText && (currentMode === 'text-to-braille' || currentMode === 'braille-to-text') && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">{t('translate.wordBreakdown', 'Word-by-Word Translation')}</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowWordBreakdown(!showWordBreakdown)}
            >
              {showWordBreakdown ? t('translate.hideBreakdown', 'Hide Breakdown') : t('translate.showBreakdown', 'Show Breakdown')}
            </Button>
          </div>
          {showWordBreakdown && (
            <WordBreakdown
              text={inputText}
              language={sourceLanguage}
              mode={currentMode}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default Translate