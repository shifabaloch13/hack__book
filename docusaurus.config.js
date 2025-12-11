// // @ts-check
// // `@ts-check` enables tsconfig.json's "exactOptionalPropertyTypes" mode

// /** @type {import('@docusaurus/types').Config} */
// const config = {
//   title: 'AI Systems in the Physical World: Physical AI & Humanoid Robotics',
//   tagline: 'Bridging the digital brain and the physical body through Physical AI systems',
//   favicon: 'img/favicon.ico',

//   // Set the production url of your site here
//   url: 'https://shifabaloch13.vercel.app',
//   // Set the /<baseUrl>/ pathname under which your site is served
//   // For GitHub pages deployment, it is often '/<projectName>/'
//   baseUrl: '/my-book/',

//   // GitHub pages deployment config.
//   organizationName: 'shifabaloch13', // Usually your GitHub org/user name.
//   projectName: 'my-book', // Usually your repo name.

//   onBrokenLinks: 'throw',
//   onBrokenMarkdownLinks: 'warn',


//   // Even if you don't use internationalization, you can use this field to set
//   // useful metadata like html lang. For example, if your site is Chinese, you
//   // may want to replace "en" with "zh-Hans".
//   i18n: {
//     defaultLocale: 'en',
//     locales: ['en'],
//   },




// // this is number 2



//   // presets: [
//   //   [
//   //     'classic',
//   //     /** @type {import('@docusaurus/preset-classic').Options} */
//   //     ({
//   //       docs: {
//   //         sidebarPath: require.resolve('./sidebars.js'),
//   //         // Please change this to your repo.
//   //         // Remove this to remove the "edit this page" links.
//   //         editUrl:
//   //           'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
//   //       },
//   //       blog: false, // Disable blog if not needed
//   //       theme: {
//   //         customCss: require.resolve('./src/css/custom.css'),
//   //       },
//   //     }),
//   //   ],
//   // ],
//   presets: [
//     [
//       'classic',
//       /** @type {import('@docusaurus/preset-classic').Options} */
//       ({
//         docs: {
//           routeBasePath: '/', // serve docs at the site root
//           sidebarPath: require.resolve('./sidebars.js'),
//           editUrl:
//             'https://github.com/shifabaloch13/HACK-HUMAN-ROBOTICS-BOOK/edit/main/',
//         },
//         blog: false, // Disable blog
//         theme: {
//           customCss: require.resolve('./src/css/custom.css'),
//         },
//       }),
//     ],
//   ],


//   themeConfig:
//     /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
//     ({
//       // Replace with your project's social card
//       image: 'img/docusaurus-social-card.jpg',
//       navbar: {
//         title: 'Physical AI & Humanoid Robotics',
//         logo: {
//           alt: 'Physical AI Logo',
//           src: 'img/logo.png',
//         },
//         items: [
//           {
//             type: 'docSidebar',
//             sidebarId: 'tutorialSidebar',
//             position: 'left',
//             label: 'Book',
//           },
//           {
//             href: 'https://github.com/your-username/my-book',
//             label: 'GitHub',
//             position: 'right',
//           },
//         ],
//       },
//       footer: {
//         style: 'dark',
//         links: [
//           {
//             title: 'Docs',
//             items: [
//               {
//                 label: 'Book',
//                 to: '/docs/intro',
//               },
//             ],
//           },
//           {
//             title: 'Community',
//             items: [
//               {
//                 label: 'Stack Overflow',
//                 href: 'https://stackoverflow.com/questions/tagged/docusaurus',
//               },
//               {
//                 label: 'Discord',
//                 href: 'https://discordapp.com/invite/docusaurus',
//               },
//             ],
//           },
//           {
//             title: 'More',
//             items: [
//               {
//                 label: 'GitHub',
//                 href: 'https://github.com/facebook/docusaurus',
//               },
//             ],
//           },
//         ],
//         copyright: `Copyright © ${new Date().getFullYear()} AI/Spec-Driven Book on Physical AI & Humanoid Robotics. Built with Docusaurus.`,
//       },
//       prism: {
//         theme: require('prism-react-renderer/themes/github'),
//         darkTheme: require('prism-react-renderer/themes/dracula'),
//       },
//     }),
// };

// module.exports = config;



// this is another one 


// @ts-check
// Docusaurus config file

// @ts-check







/**  @type {import('@docusaurus/types').Config} */

const config = {
  title: 'AI Systems in the Physical World: Physical AI & Humanoid Robotics',
  tagline: 'Bridging the digital brain and the physical body through Physical AI systems',
  favicon: 'img/favicon.ico',

  // Vercel deployment
  url: 'https://shifabaloch13.vercel.app',
  baseUrl: '/',

  organizationName: 'shifabaloch13',
  projectName: 'my-book',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/', // docs served at root
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/shifabaloch13/HACK-HUMAN-ROBOTICS-BOOK/edit/main/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'Physical AI & Humanoid Robotics',
        logo: {
          alt: 'Physical AI Logo',
          src: 'img/logo.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Book',
          },
          {
            href: 'https://github.com/shifabaloch13/HACK-HUMAN-ROBOTICS-BOOK',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Book',
                to: '/', // points to homepage (intro.mdx)
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/questions/tagged/docusaurus',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/docusaurus',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/shifabaloch13/HACK-HUMAN-ROBOTICS-BOOK',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} AI/Spec-Driven Book on Physical AI & Humanoid Robotics. Built with Docusaurus.`,
      },
      prism: {
        theme: require('prism-react-renderer/themes/github'),
        darkTheme: require('prism-react-renderer/themes/dracula'),
      },
    }),
};

module.exports = config;




// /** @type {import('@docusaurus/types').Config} */
// const config = {
//   title: 'AI Systems in the Physical World: Physical AI & Humanoid Robotics',
//   tagline: 'Bridging the digital brain and the physical body through Physical AI systems',
//   favicon: 'img/favicon.ico',

//   url: 'https://your-book-name.github.io',
//   baseUrl: '/my-book/',

//   organizationName: 'your-username',
//   projectName: 'my-book',

//   onBrokenLinks: 'throw',

//   markdown: {
//     hooks: {
//       onBrokenMarkdownLinks: 'warn',
//     },
//   },

//   i18n: {
//     defaultLocale: 'en',
//     locales: ['en'],
//   },
// };

// export default config;
