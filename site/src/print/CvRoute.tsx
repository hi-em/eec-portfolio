// G5 · /print/cv — the chrome-less surface headless Chrome prints to the
// A4-portrait ATS CV PDF every build (scripts/render-pdfs.mjs). See
// BookRoute for the @page / theme-pin / readiness notes.
import { Navigate, useSearchParams } from 'react-router-dom'
import { PrintContext } from './PrintContext'
import usePrintDoc from './usePrintDoc'
import PrintCV from './PrintCV'
import './print.css'

// THE CV IS NOT ON THE SITE (Emilie, 2026-12-27): she sends it herself. This
// route still has to exist in the built bundle, because the PDF is printed from
// it, so it only answers on this machine. Anywhere else it is the About page.
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)

export default function CvRoute() {
  return LOCAL ? <PrintedCv /> : <Navigate to="/about" replace />
}

function PrintedCv() {
  const [params] = useSearchParams()
  const bw = params.get('bw') === '1'
  const ready = usePrintDoc('Emilie El Chidiac · CV')

  return (
    <PrintContext.Provider value={true}>
      <style>{'@page { size: 210mm 297mm; margin: 0; }'}</style>
      <div
        className={`pr-doc${bw ? ' pr-bw' : ''}`}
        data-theme="light"
        data-print-ready={ready ? '' : undefined}
      >
        <PrintCV />
      </div>
    </PrintContext.Provider>
  )
}
