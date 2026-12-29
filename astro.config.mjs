import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://nitesh4546.github.io',
  base: '/logical-impulse-web',
  integrations: [
    starlight({
      title: 'logical-impulse',
      description:
        'Documentation and showcase for logical-impulse, a Hyprland (Lua) and Quickshell (ii) dotfiles setup built on end-4/dots-hyprland.',
      logo: {
        src: './public/assets/logo.svg',
      },
      favicon: '/assets/logo.svg',
      social: {
        github: 'https://github.com/Nitesh4546/logical-impulse',
      },
      editLink: {
        baseUrl: 'https://github.com/Nitesh4546/logical-impulse-web/edit/main/',
      },
      customCss: [
        '@fontsource/figtree/400.css',
        '@fontsource/figtree/500.css',
        '@fontsource/figtree/600.css',
        '@fontsource/figtree/700.css',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/500.css',
        './src/styles/custom.css',
      ],
      sidebar: [
        { label: 'Showcase', link: '/showcase/' },
        { label: 'Installation', link: '/installation/' },
        { label: 'Keybinds', link: '/keybinds/' },
        { label: 'Customization', link: '/customization/' },
        { label: 'Troubleshooting', link: '/troubleshooting/' },
        { label: 'Credits', link: '/credits/' },
      ],
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
      },
    }),
  ],
});

