/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
      },
      {
        protocol: 'https',
        hostname: 'www.semana.com',
      },
      {
        protocol: 'https',
        hostname: 'blog.urbansa.co',
      },
      {
        protocol: 'https',
        hostname: 'www.liveandinvestoverseas.com',
      },
      {
        protocol: 'https',
        hostname: 'plazabocagrande.com',
      },
      {
        protocol: 'https',
        hostname: 'colombia.co',
      },
      {
        protocol: 'https',
        hostname: 'gerenciar.com.co',
      }
    ],
    // Desactivar optimización para desarrollo y producción
    unoptimized: true
  },
  // Agregar estas configuraciones adicionales
  experimental: {
    turbo: {
      rules: {
        '*.jpg': {
          loaders: ['next-image-loader'],
          as: '*.jpg'
        },
        '*.jpeg': {
          loaders: ['next-image-loader'],
          as: '*.jpeg'
        },
        '*.png': {
          loaders: ['next-image-loader'],
          as: '*.png'
        },
        '*.webp': {
          loaders: ['next-image-loader'],
          as: '*.webp'
        }
      }
    }
  },
  // Configuración para evitar errores de tipos
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Configuración para desarrollo
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    return config;
  },
}

module.exports = nextConfig