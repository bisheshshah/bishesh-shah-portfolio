import Link from 'next/link'

const cadModels = [
  {
    title: 'Skull Project',
    description:
      'Surface-modeled anatomical study designed for 3D printing, focusing on organic curvature control and shell thickness.',
    link: 'https://stuy.onshape.com/documents/fb1743214ac82c44bf22d05e/w/2df327356ac46e1c4d9b0b91/e/99cd26d5e80487260478f38c?aa=true',
  },
  {
    title: 'Frog Project',
    description:
      'Parametric model built to demonstrate multi-body assembly alignment, hinge constraints, and color mapping for renders.',
    link: 'https://stuy.onshape.com/documents/f5d6fcde59df98fe74b38d98/w/198761c815833a6bd469677b/e/2f7e4f6cb1efedecd9afc5b9?aa=true',
  },
  {
    title: 'Row Boat Project',
    description:
      'Concept hull and seating layout optimized for manufacturability; includes exploded views and bill-of-material callouts.',
    link: 'https://stuy.onshape.com/documents/7ca354073024207fafc9052c/w/9cc5599f4ca346d8f7128acf/e/bb4f32e7a6278b3c6fef616c?aa=true',
  },
]

export default function CAD() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary-600 font-semibold uppercase tracking-wide">CAD Models & Designs</p>
          <h1 className="text-4xl font-bold text-gray-900 mt-2">Digital Prototypes & Visualizations</h1>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Each model highlights parametric workflows, surfacing, and assembly documentation suited for fabrication or
            simulation.
          </p>
        </div>

        <div className="grid gap-6">
          {cadModels.map((model) => (
            <article key={model.title} className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{model.title}</h2>
              <p className="text-gray-600 mb-4">{model.description}</p>
              <Link
                href={model.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
              >
                <span className="mr-2">→</span>
                Open Onshape model
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}


