import Link from 'next/link'

const papers = [
  {
    title: 'ADVANCEMENTS IN MARINE FUEL TECHNOLOGY: IMPLEMENTATION',
    summary:
      'Explores next-generation marine fuels, implementation challenges, and the engineering considerations behind cleaner propulsion.',
    link: 'https://drive.google.com/drive/u/4/folders/1qsonX9dEsWjTXbPGoYLVoDRp2qPzFW5X',
  },
  {
    title: 'THE EMERGENCE OF BIOGREASE TECHNOLOGY: AN EXPLORATION OF THE EVOLUTION OF SUSTAINABLE LUBRICANTS',
    summary:
      'Analyzes the shift from petroleum-based lubricants to biodegradable alternatives, with a focus on manufacturing scalability.',
    link: 'https://drive.google.com/drive/u/4/folders/1qsonX9dEsWjTXbPGoYLVoDRp2qPzFW5X',
  },
  {
    title: 'INDUSTRY 4.0: THE LUBRICANTS INDUSTRY ENTERS THE DIGITAL WORLD',
    summary:
      'Discusses how smart sensors, predictive maintenance, and data pipelines are reshaping the lubricants supply chain.',
    link: 'https://drive.google.com/drive/u/4/folders/1qsonX9dEsWjTXbPGoYLVoDRp2qPzFW5X',
  },
]

export default function Research() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary-600 font-semibold uppercase tracking-wide">Research Publications</p>
          <h1 className="text-4xl font-bold text-gray-900 mt-2">Energy, Manufacturing & Sustainability</h1>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            These papers reflect my curiosity for emerging technologies and the engineering impact they can have on
            manufacturing, transportation, and energy systems.
          </p>
        </div>

        <div className="grid gap-6">
          {papers.map((paper) => (
            <article key={paper.title} className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{paper.title}</h2>
              <p className="text-gray-600 mb-4">{paper.summary}</p>
              <Link
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
              >
                <span className="mr-2">→</span>
                Read full paper
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}


