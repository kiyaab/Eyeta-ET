import { Hands } from '@mediapipe/hands'
import { Camera } from '@mediapipe/camera_utils'
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils'
import { HAND_CONNECTIONS } from '@mediapipe/hands'

export interface HandLandmark {
  x: number
  y: number
  z: number
}

export interface HandResult {
  landmarks: HandLandmark[]
  handedness: 'Left' | 'Right'
  score: number
}

export interface SignLanguageDetectorCallbacks {
  onResults?: (results: { multiHandLandmarks: HandLandmark[][], multiHandedness: any[] }) => void
  onGestureDetected?: (gesture: string) => void
  onError?: (error: Error) => void
}

/**
 * Sign Language Detection Service using MediaPipe Hands
 * Detects hand gestures and converts them to text
 * Supports ASL alphabet (A-Z) and numbers (0-9)
 */
export class SignLanguageDetector {
  private hands: Hands | null = null
  private camera: Camera | null = null
  private videoElement: HTMLVideoElement | null = null
  private canvasElement: HTMLCanvasElement | null = null
  private canvasCtx: CanvasRenderingContext2D | null = null
  private isDetecting: boolean = false
  private callbacks: SignLanguageDetectorCallbacks = {}
  private lastGesture: string | null = null
  private readonly STABLE_FRAMES = 6 // Gesture must be stable for 6 frames (reduced for better responsiveness)
  private gestureHistory: string[] = []

  /**
   * Initialize the sign language detector
   */
  async initialize(
    videoElement: HTMLVideoElement,
    canvasElement: HTMLCanvasElement,
    callbacks: SignLanguageDetectorCallbacks = {}
  ): Promise<void> {
    this.videoElement = videoElement
    this.canvasElement = canvasElement
    this.canvasCtx = canvasElement.getContext('2d')
    this.callbacks = callbacks

    if (!this.canvasCtx) {
      throw new Error('Could not get canvas context')
    }

    // Initialize MediaPipe Hands
    this.hands = new Hands({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
      },
    })

    this.hands.setOptions({
      maxNumHands: 1, // Focus on one hand for better accuracy
      modelComplexity: 1,
      minDetectionConfidence: 0.5, // Lower threshold for better detection
      minTrackingConfidence: 0.5, // Lower threshold for better tracking
    })

    this.hands.onResults((results) => {
      if (!this.canvasCtx || !this.canvasElement) return

      // Clear canvas
      this.canvasCtx.save()
      this.canvasCtx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height)
      
      // Draw video frame
      this.canvasCtx.drawImage(
        results.image,
        0,
        0,
        this.canvasElement.width,
        this.canvasElement.height
      )

      // Draw hand landmarks and detect gesture
      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        for (const landmarks of results.multiHandLandmarks) {
          // Draw hand skeleton
          drawConnectors(
            this.canvasCtx,
            landmarks,
            HAND_CONNECTIONS,
            { color: '#00FF00', lineWidth: 2 }
          )
          drawLandmarks(this.canvasCtx, landmarks, {
            color: '#FF0000',
            lineWidth: 1,
            radius: 4,
          })

          // Detect gesture
          const gesture = this.detectGesture(landmarks)
          
          if (gesture) {
            // Add to history for stability check
            this.gestureHistory.push(gesture)
            if (this.gestureHistory.length > this.STABLE_FRAMES * 2) {
              this.gestureHistory.shift()
            }

            // Calculate confidence for current gesture
            const recentHistory = this.gestureHistory.slice(-this.STABLE_FRAMES)
            const gestureCount = recentHistory.filter(g => g === gesture).length
            const confidence = gestureCount / recentHistory.length

            // Check if gesture is stable (at least 70% confidence in recent frames - more lenient)
            if (recentHistory.length >= this.STABLE_FRAMES && confidence >= 0.7) {
              // Only trigger if it's different from last detected gesture
              if (gesture !== this.lastGesture) {
                this.lastGesture = gesture
                if (this.callbacks.onGestureDetected) {
                  this.callbacks.onGestureDetected(gesture)
                }
              }
            }

            // Display detected gesture on canvas
            this.canvasCtx.fillStyle = confidence >= 0.7 ? '#00FF00' : '#FFFF00'
            this.canvasCtx.font = 'bold 32px Arial'
            this.canvasCtx.fillText(`Detected: ${gesture}`, 10, 40)
            
            // Show confidence
            this.canvasCtx.fillStyle = confidence >= 0.7 ? '#00FF00' : '#FFFF00'
            this.canvasCtx.font = '16px Arial'
            this.canvasCtx.fillText(`Confidence: ${Math.round(confidence * 100)}%`, 10, 60)
            
            // Show hand detected message
            this.canvasCtx.fillStyle = '#00FF00'
            this.canvasCtx.font = '16px Arial'
            this.canvasCtx.fillText('Hand detected!', 10, 80)
          } else {
            // No gesture detected - clear history if it's been empty for a while
            if (this.gestureHistory.length > 0) {
              const emptyCount = this.gestureHistory.slice(-3).filter(g => !g).length
              if (emptyCount >= 3) {
                // Clear history if no gesture for 3 frames
                this.gestureHistory = []
                this.lastGesture = null
              }
            }
          }
        }
      } else {
        // No hand detected - gradually clear history
        if (this.gestureHistory.length > 0) {
          // Add null to history to track no-detection frames
          this.gestureHistory.push('')
          if (this.gestureHistory.length > this.STABLE_FRAMES * 2) {
            this.gestureHistory.shift()
          }
          
          // Clear if no hand detected for several frames
          const recentEmpty = this.gestureHistory.slice(-5).filter(g => !g).length
          if (recentEmpty >= 5) {
            this.gestureHistory = []
            this.lastGesture = null
          }
        }
        
        this.canvasCtx.fillStyle = '#FF0000'
        this.canvasCtx.font = '20px Arial'
        this.canvasCtx.fillText('No hand detected', 10, 40)
        this.canvasCtx.fillStyle = '#FFFF00'
        this.canvasCtx.font = '14px Arial'
        this.canvasCtx.fillText('Position hand in front of camera', 10, 60)
      }

      this.canvasCtx.restore()

      // Call user callback
      if (this.callbacks.onResults) {
        this.callbacks.onResults(results)
      }
    })

    // Initialize camera with better error handling
    try {
      this.camera = new Camera(this.videoElement, {
        onFrame: async () => {
          if (this.hands && this.videoElement && this.isDetecting) {
            try {
              await this.hands.send({ image: this.videoElement })
            } catch (error) {
              console.error('Error sending frame to MediaPipe:', error)
            }
          }
        },
        width: 640,
        height: 480,
      })
    } catch (error) {
      console.error('Error initializing camera:', error)
      throw new Error(`Failed to initialize camera: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  /**
   * Start detection
   */
  async start(): Promise<void> {
    if (!this.camera || !this.videoElement) {
      throw new Error('Detector not initialized. Call initialize() first.')
    }

    if (this.isDetecting) {
      return
    }

    try {
      await this.camera.start()
      this.isDetecting = true
      this.lastGesture = null
      this.gestureHistory = []
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Failed to start camera')
      if (this.callbacks.onError) {
        this.callbacks.onError(err)
      }
      throw err
    }
  }

  /**
   * Stop detection
   */
  stop(): void {
    if (this.camera) {
      this.camera.stop()
    }
    this.isDetecting = false
    this.lastGesture = null
    this.gestureHistory = []
  }

  /**
   * Calculate angle between three points
   */
  private angle(p1: HandLandmark, p2: HandLandmark, p3: HandLandmark): number {
    const a = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2))
    const b = Math.sqrt(Math.pow(p3.x - p2.x, 2) + Math.pow(p3.y - p2.y, 2))
    const c = Math.sqrt(Math.pow(p3.x - p1.x, 2) + Math.pow(p3.y - p1.y, 2))
    if (a === 0 || b === 0) return 0
    const cosAngle = (a * a + b * b - c * c) / (2 * a * b)
    // Clamp to valid range for acos
    const clamped = Math.max(-1, Math.min(1, cosAngle))
    return Math.acos(clamped) * (180 / Math.PI)
  }

  /**
   * Check if finger is extended using improved algorithm
   */
  private isFingerExtended(
    tip: HandLandmark,
    pip: HandLandmark,
    mcp: HandLandmark,
    wrist: HandLandmark
  ): boolean {
    // Method 1: Check if tip is above PIP (finger pointing up/out)
    const tipAbovePip = tip.y < pip.y
    
    // Method 2: Check distance from wrist (extended fingers are further from wrist)
    const tipWristDist = Math.sqrt(
      Math.pow(tip.x - wrist.x, 2) + Math.pow(tip.y - wrist.y, 2) + Math.pow(tip.z - wrist.z, 2)
    )
    const pipWristDist = Math.sqrt(
      Math.pow(pip.x - wrist.x, 2) + Math.pow(pip.y - wrist.y, 2) + Math.pow(pip.z - wrist.z, 2)
    )
    const tipFurther = tipWristDist > pipWristDist * 1.1 // At least 10% further
    
    // Method 3: Check angle (extended finger has larger angle between joints)
    const angle = this.angle(mcp, pip, tip)
    const angleExtended = angle > 150 // More lenient threshold
    
    // Method 4: Check if tip is significantly above MCP (for upward extension)
    const tipAboveMcp = tip.y < mcp.y - 0.02
    
    // Finger is extended if at least 2 methods agree (more robust)
    const methods = [tipAbovePip, tipFurther, angleExtended, tipAboveMcp]
    const trueCount = methods.filter(Boolean).length
    
    // Require at least 2 methods to agree, or 3 if angle is not extended
    if (angleExtended) {
      return trueCount >= 2
    } else {
      return trueCount >= 3 // Need more evidence if angle doesn't agree
    }
  }

  /**
   * Check if two points are touching (close together)
   */
  private isTouching(p1: HandLandmark, p2: HandLandmark, threshold: number = 0.05): boolean {
    const dist = Math.sqrt(
      Math.pow(p1.x - p2.x, 2) +
      Math.pow(p1.y - p2.y, 2) +
      Math.pow(p1.z - p2.z, 2)
    )
    return dist < threshold
  }

  /**
   * Calculate distance between two points
   */
  private distance(p1: HandLandmark, p2: HandLandmark): number {
    return Math.sqrt(
      Math.pow(p1.x - p2.x, 2) +
      Math.pow(p1.y - p2.y, 2) +
      Math.pow(p1.z - p2.z, 2)
    )
  }

  /**
   * Detect gesture from hand landmarks using improved ASL patterns
   */
  detectGesture(landmarks: HandLandmark[]): string | null {
    if (landmarks.length < 21) {
      return null
    }

    // Get key landmarks
    const wrist = landmarks[0]
    const thumbMCP = landmarks[2]
    const thumbIP = landmarks[3]
    const thumbTip = landmarks[4]
    const indexMCP = landmarks[5]
    const indexPIP = landmarks[6]
    const indexTip = landmarks[8]
    const middleMCP = landmarks[9]
    const middlePIP = landmarks[10]
    const middleTip = landmarks[12]
    const ringMCP = landmarks[13]
    const ringPIP = landmarks[14]
    const ringTip = landmarks[16]
    const pinkyMCP = landmarks[17]
    const pinkyPIP = landmarks[18]
    const pinkyTip = landmarks[20]

    // Check finger states with improved algorithm
    const thumbExtended = this.isFingerExtended(thumbTip, thumbIP, thumbMCP, wrist)
    const indexExtended = this.isFingerExtended(indexTip, indexPIP, indexMCP, wrist)
    const middleExtended = this.isFingerExtended(middleTip, middlePIP, middleMCP, wrist)
    const ringExtended = this.isFingerExtended(ringTip, ringPIP, ringMCP, wrist)
    const pinkyExtended = this.isFingerExtended(pinkyTip, pinkyPIP, pinkyMCP, wrist)

    // Check if fingers are bent (opposite of extended)
    const thumbBent = !thumbExtended
    const indexBent = !indexExtended
    const middleBent = !middleExtended
    const ringBent = !ringExtended
    const pinkyBent = !pinkyExtended

    // Calculate key distances
    const thumbIndexDist = this.distance(thumbTip, indexTip)
    const indexMiddleDist = this.distance(indexTip, middleTip)
    const thumbPinkyDist = this.distance(thumbTip, pinkyTip)

    // ASL ALPHABET DETECTION - Check specific patterns first to avoid conflicts
    
    // Check for O/0 first (most specific - curved fingers touching)
    if (indexBent && middleBent && ringBent && pinkyBent && thumbExtended) {
      const thumbIndexDist = this.distance(thumbTip, indexTip)
      const thumbMiddleDist = this.distance(thumbTip, middleTip)
      const thumbRingDist = this.distance(thumbTip, ringTip)
      const isCurved = indexTip.y > indexMCP.y && middleTip.y > middleMCP.y
      
      if (isCurved && (thumbIndexDist < 0.08 || thumbMiddleDist < 0.08 || thumbRingDist < 0.08)) {
        // Check if it's 0 (number) or O (letter) - 0 is more circular
        if (thumbIndexDist < 0.08 && thumbMiddleDist < 0.08) {
          return '0' // Number 0
        }
        return 'O' // Letter O
      }
    }
    
    // A: Fist with thumb extended to side (not touching, not T)
    if (indexBent && middleBent && ringBent && pinkyBent && thumbExtended) {
      const thumbIndexDistToMCP = this.distance(thumbTip, indexMCP)
      const thumbMiddleDistToMCP = this.distance(thumbTip, middleMCP)
      // A: Thumb extended but not between fingers (not T)
      if (thumbIndexDist > 0.08 && (thumbIndexDistToMCP >= 0.08 || thumbMiddleDistToMCP >= 0.08)) {
        return 'A'
      }
    }

    // B: All four fingers extended, thumb bent
    if (indexExtended && middleExtended && ringExtended && pinkyExtended && thumbBent) {
      return 'B'
    }

    // C: Curved C shape - thumb and index form C
    if (thumbExtended && indexExtended && !middleExtended && !ringExtended && !pinkyExtended) {
      if (thumbIndexDist > 0.1 && thumbIndexDist < 0.25) {
        return 'C'
      }
    }

    // D: Index extended up, others bent, thumb to side
    if (indexExtended && middleBent && ringBent && pinkyBent && thumbExtended) {
      if (thumbIndexDist > 0.1) {
        return 'D'
      }
    }


    // F: Thumb and index touching, other three extended
    if (middleExtended && ringExtended && pinkyExtended && indexBent && thumbBent) {
      if (this.isTouching(thumbTip, indexTip, 0.06)) {
        return 'F'
      }
    }

    // G: Index pointing (extended), others bent
    if (indexExtended && middleBent && ringBent && pinkyBent && thumbExtended) {
      if (thumbIndexDist > 0.12) {
        return 'G'
      }
    }


    // I: Pinky extended, others bent, thumb bent
    if (indexBent && middleBent && ringBent && pinkyExtended && thumbBent) {
      // I: Pinky extended upward
      if (pinkyTip.y < pinkyMCP.y) {
        return 'I'
      }
    }

    // J: Pinky extended with movement (static detection - similar to I but thumb may be extended)
    if (indexBent && middleBent && ringBent && pinkyExtended) {
      // J: Pinky extended, thumb may be slightly extended
      if (thumbExtended && pinkyTip.y < pinkyMCP.y) {
        return 'J'
      }
    }

    // K: Index and middle extended, thumb touches middle (check before R)
    if (indexExtended && middleExtended && ringBent && pinkyBent && thumbExtended) {
      const thumbMiddleDist = this.distance(thumbTip, middleTip)
      if (thumbMiddleDist < 0.08) {
        return 'K'
      }
    }

    // L: Thumb and index extended at right angle
    if (indexExtended && middleBent && ringBent && pinkyBent && thumbExtended) {
      if (thumbIndexDist > 0.12 && thumbIndexDist < 0.25) {
        return 'L'
      }
    }

    // M: Three fingers (index, middle, ring) bent, thumb between index and middle
    if (indexBent && middleBent && ringBent && pinkyExtended && thumbExtended) {
      // M: Thumb is between index and middle fingers
      const thumbIndexDist = this.distance(thumbTip, indexMCP)
      const thumbMiddleDist = this.distance(thumbTip, middleMCP)
      if (thumbIndexDist < 0.1 && thumbMiddleDist < 0.1) {
        return 'M'
      }
    }

    // N: Index and middle bent, ring and pinky extended, thumb between index and middle
    if (indexBent && middleBent && ringExtended && pinkyExtended && thumbExtended) {
      // N: Thumb is between index and middle fingers
      const thumbIndexDist = this.distance(thumbTip, indexMCP)
      const thumbMiddleDist = this.distance(thumbTip, middleMCP)
      if (thumbIndexDist < 0.1 && thumbMiddleDist < 0.1) {
        return 'N'
      }
    }


    // P: Thumb and index extended downward
    if (indexExtended && middleBent && ringBent && pinkyBent && thumbExtended) {
      // P is similar to K but thumb position differs
      if (thumbIndexDist < 0.1 && thumbTip.y > indexTip.y) {
        return 'P'
      }
    }

    // Q: Thumb and index extended downward
    if (indexExtended && middleBent && ringBent && pinkyBent && thumbExtended) {
      if (thumbIndexDist > 0.1 && thumbTip.y > thumbMCP.y) {
        return 'Q'
      }
    }

    // R: Index and middle crossed (index over middle) - check after K
    if (indexExtended && middleExtended && ringBent && pinkyBent && thumbExtended) {
      const thumbMiddleDist = this.distance(thumbTip, middleTip)
      // R: Fingers crossed, thumb not touching middle (different from K)
      if (indexTip.x < middleTip.x && indexMiddleDist < 0.1 && thumbMiddleDist >= 0.08) {
        return 'R'
      }
    }

    // S: Closed fist with thumb over fingers (check before E)
    if (indexBent && middleBent && ringBent && pinkyBent && thumbBent) {
      // S is a tight fist - check if thumb is covering fingers
      const thumbIndexDist = this.distance(thumbTip, indexTip)
      if (thumbIndexDist < 0.05) {
        return 'S'
      }
    }
    
    // E: All fingers bent (closed fist) - check after S
    if (indexBent && middleBent && ringBent && pinkyBent) {
      // E has thumb slightly extended or bent, but all other fingers are clearly bent
      const thumbAngle = this.angle(thumbMCP, thumbIP, thumbTip)
      if (thumbAngle < 120 || !thumbExtended) {
        // Make sure it's not S (thumb covering)
        const thumbIndexDist = this.distance(thumbTip, indexTip)
        if (thumbIndexDist >= 0.05) {
          return 'E'
        }
      }
    }

    // T: Thumb between index and middle (fist with thumb inserted) - check before A
    if (indexBent && middleBent && ringBent && pinkyBent && thumbExtended) {
      // T: Thumb is inserted between index and middle fingers
      const thumbIndexDistToMCP = this.distance(thumbTip, indexMCP)
      const thumbMiddleDistToMCP = this.distance(thumbTip, middleMCP)
      if (thumbIndexDistToMCP < 0.08 && thumbMiddleDistToMCP < 0.08 && thumbTip.y < thumbMCP.y) {
        return 'T'
      }
    }

    // U: Index and middle extended together (check before V and H)
    if (indexExtended && middleExtended && ringBent && pinkyBent && thumbBent) {
      if (indexMiddleDist < 0.06) {
        return 'U'
      }
    }

    // V: Index and middle extended apart (peace sign) - check after U
    if (indexExtended && middleExtended && ringBent && pinkyBent && thumbBent) {
      if (indexMiddleDist > 0.08 && indexMiddleDist < 0.2) {
        return 'V'
      }
    }
    
    // H: Index and middle extended together, thumb bent (check after U/V)
    if (indexExtended && middleExtended && ringBent && pinkyBent && thumbBent) {
      if (indexMiddleDist < 0.08 && indexMiddleDist >= 0.06) {
        return 'H'
      }
    }

    // W: Index, middle, ring extended
    if (indexExtended && middleExtended && ringExtended && pinkyBent && thumbBent) {
      return 'W'
    }

    // X: Index bent at PIP (hook shape)
    if (middleBent && ringBent && pinkyBent && thumbBent) {
      // X: Index finger is bent at the middle joint, forming a hook
      const indexAngle = this.angle(indexMCP, indexPIP, indexTip)
      const indexBentAtMiddle = indexAngle < 90 && indexTip.y > indexPIP.y
      if (indexBentAtMiddle) {
        return 'X'
      }
    }

    // Y: Thumb and pinky extended
    if (indexBent && middleBent && ringBent && pinkyExtended && thumbExtended) {
      if (thumbPinkyDist > 0.15) {
        return 'Y'
      }
    }

    // Z: Index extended, then movement (static - use index pointing)
    if (indexExtended && middleBent && ringBent && pinkyBent && thumbExtended) {
      // Z requires movement, detect as index pointing
      if (thumbIndexDist > 0.15) {
        return 'Z'
      }
    }

    // NUMBERS (0-9) - 0 is already handled above with O

    // 1: Index extended
    if (indexExtended && middleBent && ringBent && pinkyBent && thumbBent) {
      return '1'
    }

    // 2: Index and middle extended
    if (indexExtended && middleExtended && ringBent && pinkyBent && thumbBent) {
      return '2'
    }

    // 3: Index, middle, ring extended
    if (indexExtended && middleExtended && ringExtended && pinkyBent && thumbBent) {
      return '3'
    }

    // 4: All fingers except thumb extended
    if (indexExtended && middleExtended && ringExtended && pinkyExtended && thumbBent) {
      return '4'
    }

    // 5: All fingers extended (open hand)
    if (indexExtended && middleExtended && ringExtended && pinkyExtended && thumbExtended) {
      // Make sure it's not 0 (which has fingers curved)
      const thumbIndexDist = this.distance(thumbTip, indexTip)
      if (thumbIndexDist > 0.15) {
        return '5'
      }
    }

    // 6: Thumb and pinky touching
    if (indexBent && middleBent && ringBent && pinkyExtended && thumbExtended) {
      if (this.isTouching(thumbTip, pinkyTip, 0.08)) {
        return '6'
      }
    }

    // 7: Thumb touches middle
    if (indexBent && middleExtended && ringExtended && pinkyExtended && thumbExtended) {
      if (this.isTouching(thumbTip, middleTip, 0.08)) {
        return '7'
      }
    }

    // 8: Thumb touches ring
    if (indexBent && middleBent && ringExtended && pinkyExtended && thumbExtended) {
      if (this.isTouching(thumbTip, ringTip, 0.08)) {
        return '8'
      }
    }

    // 9: Thumb touches index (fist with thumb)
    if (indexBent && middleBent && ringBent && pinkyBent && thumbExtended) {
      if (this.isTouching(thumbTip, indexTip, 0.08)) {
        return '9'
      }
    }

    return null
  }

  /**
   * Cleanup resources
   */
  dispose(): void {
    this.stop()
    if (this.hands) {
      this.hands.close()
      this.hands = null
    }
    this.camera = null
    this.videoElement = null
    this.canvasElement = null
    this.canvasCtx = null
    this.lastGesture = null
    this.gestureHistory = []
  }

  /**
   * Check if camera is available
   */
  static async checkCameraAvailability(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      stream.getTracks().forEach((track) => track.stop())
      return true
    } catch {
      return false
    }
  }
}
