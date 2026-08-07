import mammoth from 'mammoth'
import * as pdfjsLib from 'pdfjs-dist'
import Tesseract from 'tesseract.js'

// Initialize PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`

export interface ProcessedFile {
  text: string
  metadata: {
    type: string
    pages?: number
    size: number
  }
}

export class FileProcessor {
  async processPDF(file: File): Promise<ProcessedFile> {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
    let text = ''

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const textContent = await page.getTextContent()
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ')
      text += pageText + '\n'
    }

    return {
      text,
      metadata: {
        type: 'pdf',
        pages: pdf.numPages,
        size: file.size,
      },
    }
  }

  async processDOCX(file: File): Promise<ProcessedFile> {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.extractRawText({ arrayBuffer })
    
    return {
      text: result.value,
      metadata: {
        type: 'docx',
        size: file.size,
      },
    }
  }

  async processTXT(file: File): Promise<ProcessedFile> {
    const text = await file.text()
    
    return {
      text,
      metadata: {
        type: 'txt',
        size: file.size,
      },
    }
  }

  async processImage(file: File): Promise<ProcessedFile> {
    const { data: { text } } = await Tesseract.recognize(file, 'eng+amh+ara', {
      logger: (m) => console.log(m),
    })
    
    return {
      text,
      metadata: {
        type: 'image',
        size: file.size,
      },
    }
  }

  async processFile(file: File): Promise<ProcessedFile> {
    const type = file.type
    const name = file.name.toLowerCase()

    if (type === 'application/pdf' || name.endsWith('.pdf')) {
      return this.processPDF(file)
    } else if (
      type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      name.endsWith('.docx')
    ) {
      return this.processDOCX(file)
    } else if (type === 'text/plain' || name.endsWith('.txt')) {
      return this.processTXT(file)
    } else if (type.startsWith('image/') || /\.(jpg|jpeg|png|gif|bmp)$/i.test(name)) {
      return this.processImage(file)
    } else {
      throw new Error(`Unsupported file type: ${type}`)
    }
  }
}

export const fileProcessor = new FileProcessor()


