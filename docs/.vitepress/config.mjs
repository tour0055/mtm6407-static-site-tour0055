import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Mamadou Touré",
  description: "Personal Digital Portfolio",
  base: '/mtm6407-static-site-tour0055/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About Me', link: '/about' },
      { text: 'Projects', link: '/projects' },
      { text: 'Skills', link: '/skills' },
      { text: 'Contact', link: '/contact' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/tour0055' }
    ],

    footer: {
      message: 'Designed and developed by Mamadou Touré.',
      copyright: 'Copyright © 2026 Mamadou Touré'
    }
  }
})