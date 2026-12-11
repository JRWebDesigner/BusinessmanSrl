/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/servicios/inscripcion-nso', destination: '/servicios/asuntos-regulatorios', permanent: true },
      { source: '/servicios/certificados-comercializacion', destination: '/servicios/asuntos-regulatorios', permanent: true },
      { source: '/servicios/despachos-aduaneros', destination: '/servicios/importaciones-servicios-logisticos', permanent: true },
      { source: '/servicios/apertura-empresas', destination: '/contacto', permanent: true },
      { source: '/servicios/cierre-empresas', destination: '/contacto', permanent: true },
      { source: '/servicios/asesoria-empresarial', destination: '/contacto', permanent: true },
    ]
  },
  experimental: {
    agentUpgrade: 'security',
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
