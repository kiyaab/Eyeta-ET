import { saveAs } from 'file-saver'
import jsPDF from 'jspdf'
import type { ExportFormat } from '@/types'

export class ExportService {
  async exportBRF(text: string, filename: string = 'translation'): Promise<void> {
    // BRF format is a text file with Braille characters
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    saveAs(blob, `${filename}.brf`)
  }

  async exportPDF(text: string, filename: string = 'translation'): Promise<void> {
    const pdf = new jsPDF()
    const lines = pdf.splitTextToSize(text, 180)
    let y = 20

    lines.forEach((line: string) => {
      if (y > 280) {
        pdf.addPage()
        y = 20
      }
      pdf.text(line, 10, y)
      y += 7
    })

    pdf.save(`${filename}.pdf`)
  }

  async exportTXT(text: string, filename: string = 'translation'): Promise<void> {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    saveAs(blob, `${filename}.txt`)
  }

  async exportEmboss(text: string, filename: string = 'translation'): Promise<void> {
    // Emboss-ready format: plain text with proper spacing for embossing
    const embossText = text
      .replace(/\s+/g, ' ') // Normalize spaces
      .replace(/\n/g, '\r\n') // Windows line endings for embossers
    
    const blob = new Blob([embossText], { type: 'text/plain;charset=utf-8' })
    saveAs(blob, `${filename}.emboss.txt`)
  }

  async export(format: ExportFormat, text: string, filename?: string): Promise<void> {
    switch (format) {
      case 'brf':
        return this.exportBRF(text, filename)
      case 'pdf':
        return this.exportPDF(text, filename)
      case 'txt':
        return this.exportTXT(text, filename)
      case 'emboss':
        return this.exportEmboss(text, filename)
      default:
        throw new Error(`Unsupported export format: ${format}`)
    }
  }
}

export const exportService = new ExportService()


