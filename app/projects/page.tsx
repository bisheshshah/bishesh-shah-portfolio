import Link from 'next/link'

const projects = [
  {
    title: 'Solar Panel Coating Project',
    description:
      'Investigated anti-soiling coatings to improve photovoltaic efficiency and documented testing methodology, material selection, and system performance.',
    link: 'https://drive.google.com/file/d/1fymIoKpvBjPh1BqCniE6vn1rJmPSFyvm/view?usp=sharing',
  },
  {
    title: 'Telecommunication Internship',
    description:
      'Gained hands-on experience in telecommunications engineering, working on system design, network optimization, and technical documentation. Contributed to real-world projects involving infrastructure development and performance analysis.',
    link: 'https://drive.google.com/file/d/1oolR-96HSe7Y9En7RIQinlvQ8S5FVuHU/view?usp=sharing',
  },
]

export default function Projects() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary-600 font-semibold uppercase tracking-wide">Engineering Projects</p>
          <h1 className="text-4xl font-bold text-gray-900 mt-2">Hands-on Systems & Prototypes</h1>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Each project reflects a balance of mechanical design intuition and data-driven validation. Explore detailed
            documentation, CAD, and test results below.
          </p>
        </div>

        <div className="grid gap-6">
          {projects.map((project) => (
            <div key={project.title} className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h2>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
              >
                <span className="mr-2">→</span>
                View full project brief
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
