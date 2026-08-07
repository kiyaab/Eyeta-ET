import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SignLanguageDetector as SignDetector } from '@/services/signLanguage'
import { Video, Square, RotateCcw, AlertCircle, Info, BookOpen } from 'lucide-react'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { SignLanguageGuide } from './SignLanguageGuide'

interface SignLanguageDetectorProps {
  onTextDetected: (text: string) => void
  onError?: (error: Error) => void
}

export const SignLanguageDetector: React.FC<SignLanguageDetectorProps> = ({
  onTextDetected,
  onError,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const detectorRef = useRef<SignDetector | null>(null)
  const [isDetecting, setIsDetecting] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [detectedText, setDetectedText] = useState<string>('')
  const [currentGesture, setCurrentGesture] = useState<string | null>(null)
  const [showInfo, setShowInfo] = useState(true)
  const [debugMode, setDebugMode] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const lastDetectedGestureRef = useRef<string | null>(null)

  const initializeDetector = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) {
      return
    }

    try {
      // Check camera availability
      const cameraAvailable = await SignDetector.checkCameraAvailability()
      if (!cameraAvailable) {
        throw new Error('Camera is not available. Please grant camera permissions.')
      }

      // Set canvas size to match video
      if (canvasRef.current) {
        canvasRef.current.width = 640
        canvasRef.current.height = 480
      }

      const detector = new SignDetector()
      
      await detector.initialize(videoRef.current, canvasRef.current, {
        onResults: (results) => {
          // Results are handled internally by the detector
          // Add debug logging if needed
          if (debugMode) {
            console.log('MediaPipe results:', results)
          }
        },
        onGestureDetected: (gesture: string) => {
          console.log('Gesture detected:', gesture)
          // Add gesture to text (detector already handles stability)
          setCurrentGesture(gesture)
          
          // Only add if it's different from last detected (prevent rapid duplicates)
          if (gesture !== lastDetectedGestureRef.current) {
            lastDetectedGestureRef.current = gesture
            
            setDetectedText((prev) => {
              const newText = prev + gesture
              console.log('Updating detected text:', newText)
              onTextDetected(newText)
              return newText
            })
            
            // Show feedback
            toast.success(`Detected: ${gesture}`, { 
              icon: '✅',
              duration: 2000,
              position: 'bottom-center'
            })
            
            // Reset after delay to allow same gesture again
            setTimeout(() => {
              lastDetectedGestureRef.current = null
              setCurrentGesture(null)
            }, 2000) // Reduced from 3000 to 2000 for faster response
          }
        },
        onError: (err) => {
          setError(err.message)
          if (onError) {
            onError(err)
          }
          toast.error(`Sign language detection error: ${err.message}`)
        },
      })

      detectorRef.current = detector
      setIsInitialized(true)
      setError(null)
      console.log('Sign language detector initialized successfully')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to initialize sign language detector'
      setError(errorMessage)
      if (onError) {
        onError(err instanceof Error ? err : new Error(errorMessage))
      }
      toast.error(errorMessage)
    }
  }, [onTextDetected, onError])

  const startDetection = useCallback(async () => {
    if (!detectorRef.current) {
      await initializeDetector()
    }

    if (detectorRef.current) {
      try {
        console.log('Starting detection...')
        await detectorRef.current.start()
        setIsDetecting(true)
        setError(null)
        lastDetectedGestureRef.current = null
        console.log('Detection started successfully')
        toast.success('Sign language detection started', { icon: '👋' })
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to start detection'
        console.error('Error starting detection:', err)
        setError(errorMessage)
        setIsDetecting(false)
        toast.error(errorMessage)
      }
    }
  }, [initializeDetector])

  const stopDetection = useCallback(() => {
    if (detectorRef.current) {
      detectorRef.current.stop()
      setIsDetecting(false)
      lastDetectedGestureRef.current = null
      setCurrentGesture(null)
      toast('Sign language detection stopped', { icon: '⏹️' })
    }
  }, [])

  const clearText = useCallback(() => {
    setDetectedText('')
    lastDetectedGestureRef.current = null
    setCurrentGesture(null)
    onTextDetected('')
  }, [onTextDetected])

  const addSpace = useCallback(() => {
    setDetectedText((prev) => {
      const newText = prev + ' '
      onTextDetected(newText)
      return newText
    })
  }, [onTextDetected])

  useEffect(() => {
    return () => {
      if (detectorRef.current) {
        detectorRef.current.dispose()
      }
    }
  }, [])

  return (
    <div className="space-y-4">
      {/* Gesture Guide */}
      {showGuide && (
        <SignLanguageGuide onClose={() => setShowGuide(false)} />
      )}

      {/* Information Card */}
      {showInfo && (
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <Info size={20} className="text-blue-600 dark:text-blue-400" />
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                  Sign Language Detection
                </h3>
              </div>
              <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
                This system uses American Sign Language (ASL) to detect hand gestures and convert them to text.
                <strong className="block mt-1">Note:</strong> Sign language detection produces English letters (A-Z) and numbers (0-9), which will be automatically translated to braille.
              </p>
              <div className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                <p><strong>Supported:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>All letters: A-Z</li>
                  <li>All numbers: 0-9</li>
                  <li>Works with any language - detected text can be translated</li>
                </ul>
                <p className="mt-2"><strong>How to use:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Position your hand clearly in front of the camera (about 1-2 feet away)</li>
                  <li>Make sure your hand is well-lit and fully visible</li>
                  <li>Make the ASL sign language gesture and hold it steady for 1-2 seconds</li>
                  <li>The system will detect and add the letter/number automatically when stable</li>
                  <li>You'll see "Detected: [letter]" on the camera view when recognized</li>
                  <li>Click "Add Space" to add spaces between words</li>
                  <li>Click "Clear" to reset the detected text</li>
                  <li>Enable "Debug Mode" to see detection details</li>
                </ul>
                <p className="mt-2 text-xs text-blue-600 dark:text-blue-300">
                  <strong>Tip:</strong> Hold each gesture steady for best results. The system requires 8 stable frames before detecting.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowInfo(false)}
              className="ml-4 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
            >
              ×
            </button>
          </div>
        </Card>
      )}

      {/* Detection Card */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Camera Detection</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowGuide(!showGuide)}
            >
              <BookOpen size={16} className="mr-2" />
              {showGuide ? 'Hide' : 'Show'} Guide
            </Button>
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={debugMode}
                onChange={(e) => setDebugMode(e.target.checked)}
                className="rounded"
              />
              <span>Debug Mode</span>
            </label>
            <div className="flex space-x-2">
            {!isDetecting ? (
              <Button
                onClick={startDetection}
                disabled={!isInitialized && error !== null}
                variant="primary"
              >
                <Video size={16} className="mr-2" />
                Start Detection
              </Button>
            ) : (
              <Button onClick={stopDetection} variant="danger">
                <Square size={16} className="mr-2" />
                Stop Detection
              </Button>
            )}
            <Button onClick={addSpace} variant="outline" disabled={!isDetecting}>
              Add Space
            </Button>
            <Button onClick={clearText} variant="outline" disabled={!detectedText}>
              <RotateCcw size={16} className="mr-2" />
              Clear
            </Button>
            </div>
          </div>
        </div>

        {error && (
          <div className="flex items-center space-x-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <AlertCircle size={16} className="text-red-600 dark:text-red-400" />
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {/* Camera View */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-900">
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ display: isDetecting ? 'block' : 'none' }}
                autoPlay
                playsInline
                muted
              />
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ display: isDetecting ? 'block' : 'none', pointerEvents: 'none' }}
              />
              {!isDetecting && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                  <div className="text-center">
                    <Video size={48} className="mx-auto mb-2 text-gray-400" />
                    <p className="text-gray-500 dark:text-gray-400">
                      Click "Start Detection" to begin
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {currentGesture && (
          <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-sm text-green-600 dark:text-green-400">
              Detected Gesture: <span className="font-bold text-lg">{currentGesture}</span>
            </p>
            {debugMode && (
              <p className="text-xs text-green-500 dark:text-green-300 mt-1">
                Last detected: {lastDetectedGestureRef.current || 'None'}
              </p>
            )}
          </div>
        )}

        {debugMode && isDetecting && (
          <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-600 dark:text-gray-400">
              <strong>Debug Info:</strong>
            </p>
            <ul className="text-xs text-gray-500 dark:text-gray-500 mt-1 space-y-1">
              <li>Detection: {isDetecting ? 'Active' : 'Inactive'}</li>
              <li>Current Gesture: {currentGesture || 'None'}</li>
              <li>Last Added: {lastDetectedGestureRef.current || 'None'}</li>
              <li>Detected Text Length: {detectedText.length}</li>
            </ul>
          </div>
        )}

        {detectedText && (
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-sm font-medium mb-2">Detected Text:</p>
            <p className="text-xl font-mono break-words min-h-[2rem]">{detectedText || ' '}</p>
          </div>
        )}
      </Card>
    </div>
  )
}
