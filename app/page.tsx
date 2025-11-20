import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Bishesh Shah
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 mb-4">
              Mechanical Engineering Student
            </p>
            <p className="text-xl text-primary-600 font-semibold mb-8">
              Cornell University
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              Seeking opportunities in <span className="font-semibold text-primary-700">Design</span>,{' '}
              <span className="font-semibold text-primary-700">Manufacturing</span>, and{' '}
              <span className="font-semibold text-primary-700">Energy</span> sectors
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/projects"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
              >
                View My Projects
              </Link>
              <Link
                href="/research"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg border-2 border-primary-600"
              >
                Research Papers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About Me</h2>
              <p className="text-lg text-gray-700 mb-4">
                I'm a Mechanical Engineering student at Cornell University with a passion for 
                innovative design, precision manufacturing, and sustainable energy solutions. 
                My academic journey has equipped me with a strong foundation in mechanical systems, 
                materials science, and engineering principles.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Through hands-on projects and research, I've developed expertise in CAD modeling, 
                prototyping, and engineering analysis. I'm actively seeking internship opportunities 
                where I can apply my skills and contribute to meaningful engineering challenges.
              </p>
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Areas of Interest</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium">
                    Product Design
                  </span>
                  <span className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium">
                    Manufacturing Processes
                  </span>
                  <span className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium">
                    Energy Systems
                  </span>
                  <span className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium">
                    CAD Modeling
                  </span>
                  <span className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium">
                    Prototyping
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-200 to-primary-300 rounded-lg p-8 shadow-xl">
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Engineering Projects</h3>
                  <p className="text-gray-600 mb-4">
                    Explore the mechanical systems and design challenges I've tackled through my various experiences.
                  </p>
                  <Link
                    href="/projects"
                    className="inline-flex items-center px-5 py-2 bg-primary-600 text-white font-semibold rounded-full shadow hover:bg-primary-700 transition-colors"
                  >
                    View project details
                    <span className="ml-2">→</span>
                  </Link>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Research Publications</h3>
                  <p className="text-gray-600 mb-4">
                    Dive into academic work focused on emerging energy and manufacturing topics.
                  </p>
                  <Link
                    href="/research"
                    className="inline-flex items-center px-5 py-2 bg-primary-600 text-white font-semibold rounded-full shadow hover:bg-primary-700 transition-colors"
                  >
                    View research library
                    <span className="ml-2">→</span>
                  </Link>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">CAD Models & Designs</h3>
                  <p className="text-gray-600 mb-4">
                    See CAD-driven solutions highlighting modeling skills and attention to detail.
                  </p>
                  <Link
                    href="/cad"
                    className="inline-flex items-center px-5 py-2 bg-primary-600 text-white font-semibold rounded-full shadow hover:bg-primary-700 transition-colors"
                  >
                    View CAD portfolio
                    <span className="ml-2">→</span>
                  </Link>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Links</h3>
                  <Link
                    href="/resume"
                    className="inline-flex items-center px-5 py-2 bg-primary-600 text-white font-semibold rounded-full shadow hover:bg-primary-700 transition-colors"
                  >
                    View My Resume
                    <span className="ml-2">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Skills & Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-primary-600 text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Design & CAD</h3>
              <p className="text-gray-600">
                Proficient in CAD modeling, technical drawing, and design optimization 
                for manufacturing and assembly.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-primary-600 text-4xl mb-4">⚙️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Manufacturing</h3>
              <p className="text-gray-600">
                Experience with manufacturing processes, quality control, and production 
                optimization techniques.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-primary-600 text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Energy Systems</h3>
              <p className="text-gray-600">
                Knowledge of energy conversion, sustainable systems, and efficiency 
                analysis in mechanical applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl mb-8 text-primary-100">
            I'm always interested in discussing engineering opportunities, collaborative projects, 
            or innovative ideas in design, manufacturing, and energy.
          </p>
          <p className="text-lg text-primary-100">
            Feel free to reach out through LinkedIn or email to connect!
          </p>
          <div className="mt-6">
            <Link
              href="https://www.linkedin.com/in/bishesh-shah"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-full shadow-lg border border-primary-500 hover:bg-primary-50 transition-colors mr-4"
            >
              Connect on LinkedIn
            </Link>
            <Link
              href="mailto:bs897@cornell.edu"
              className="inline-flex items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-full shadow-lg hover:bg-primary-50 transition-colors"
            >
              Email Me: bs897@cornell.edu
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}


