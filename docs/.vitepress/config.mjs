// .vitepress/config.mjs
import { defineConfig } from 'vitepress'
import sidebar from './sidebar.mjs'

export default defineConfig({
  title: "Nagamax Documentation",
  description: "Nagamax User Guide & System Manual",
  base: '/Nagamax-docs/',

  themeConfig: {
    logo: '/assets/general/logo.svg',
    
    nav: [
      { text: 'Home', link: '/' },
      { 
        text: 'Modules', 
        items: [
          { text: 'Dashboard', link: '/modules/dashboard/overview' },
          { text: 'Sales Info', link: '/modules/sales-info/sales-information' },
          { text: 'Dealer Module', link: '/modules/dealer/dealers' },
          { text: 'User Module', link: '/modules/user/users' }
        ]
      },
      { text: 'Roles', link: '/roles/overview' },
      { text: 'Registration', link: '/registration/account-types' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/Nagamax-docs' }
    ],

    sidebar: sidebar,

    footer: {
      message: 'Nagamax Documentation',
      copyright: 'Copyright © 2024 Nagamax'
    },

    editLink: {
      pattern: 'https://github.com/yourusername/Nagamax-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    lastUpdatedText: 'Last Updated'
  },

  // Remove the entire markdown theme config or use a valid theme
  markdown: {
    // Remove theme line or use a built-in theme
    // theme: 'material-palenight', // Remove this line
    lineNumbers: true
  }
})