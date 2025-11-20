import Link from 'next/link'

const resumeLink =
  'https://docs.google.com/document/d/1MTHIPLD4-OlxUKXSEjrVpA_ytsp67yQPt5PH_YThilk/edit?usp=sharing'

export default function Resume() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-10">
          <p className="text-primary-600 font-semibold uppercase tracking-wide text-center">Resume</p>
          <h1 className="text-4xl font-bold text-gray-900 mt-2 text-center">Bishesh Shah</h1>
          <p className="text-gray-600 mt-4 text-center">
            Mechanical Engineering student at Cornell University seeking internships in design, manufacturing, and
            energy systems.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <Link
              href={resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 bg-primary-600 text-white font-semibold rounded-full shadow-lg hover:bg-primary-700 transition-colors"
            >
              <span className="mr-2">→</span>
              Open Resume (Google Docs)
            </Link>
            <p className="text-sm text-gray-500 text-center">
              Opens in a new tab. Download, print, or share directly from Google Docs.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}


