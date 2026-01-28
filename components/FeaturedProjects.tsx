export default function FeaturedProjects() {
  const projects = [
    {
      id: 1,
      title: 'Modern Living Room',
      category: 'Residential',
      image: '/images/project-1.jpg',
    },
    {
      id: 2,
      title: 'Minimalist Bedroom',
      category: 'Residential',
      image: '/images/project-2.jpg',
    },
    {
      id: 3,
      title: 'Executive Office',
      category: 'Commercial',
      image: '/images/project-3.jpg',
    },
    {
      id: 4,
      title: 'Luxury Kitchen',
      category: 'Residential',
      image: '/images/project-4.jpg',
    },
    {
      id: 5,
      title: 'Boutique Showroom',
      category: 'Commercial',
      image: '/images/project-5.jpg',
    },
    {
      id: 6,
      title: 'Contemporary Dining',
      category: 'Residential',
      image: '/images/project-6.jpg',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Featured Projects
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Explore our stunning portfolio of completed projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative w-full h-64 md:h-80 bg-gray-300">
                {/* Placeholder for image */}
                <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                  <span className="text-gray-600 text-sm">Image: {project.title}</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4 md:p-6">
                <div className="text-white">
                  <p className="text-sm text-gray-300 mb-1">{project.category}</p>
                  <h3 className="text-xl md:text-2xl font-bold">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="border-2 border-gray-900 text-gray-900 font-bold py-3 px-8 rounded-lg hover:bg-gray-900 hover:text-white transition-colors duration-300">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}
