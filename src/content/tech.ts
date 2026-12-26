import { siTypescript, siReact, siAstro, siNodedotjs, siNestjs, siPython, siPostgresql, siMongodb, siRedis, siDocker, siGithubactions, siFigma, siVuedotjs, siNextdotjs, siGraphql, siTailwindcss, siMysql, siLaravel, siPhp, siFlutter, siOpenjdk, siWordpress, siStrapi } from 'simple-icons';

interface Tech { icon: { path: string; hex: string; stroke?: boolean }; symbols: string[] }

// simple-icons ya no incluye AWS: versión propia, dibujada con trazo.
const aws = {
  hex: 'FF9900', stroke: true,
  path: 'M6.9 6.8v4.9M6.9 9.25a2.35 2.35 0 1 1-4.7 0 2.35 2.35 0 0 1 4.7 0M9 6.9l1.5 4.7L12 6.9l1.5 4.7L15 6.9M21.3 7.7c-.5-.6-1.2-.9-2-.9-1.1 0-1.9.5-1.9 1.3 0 1.8 4.2.8 4.2 2.5 0 .8-.9 1.3-2.1 1.3-.9 0-1.8-.4-2.3-1M3 15.4c5 3.7 12.2 3.9 17 .8M17.4 15.3l3.3-.2-.7 3.2',
};

/** Icono y color de cada tecnología, y los símbolos que caen al pulsarla. */
export const techs: Record<string, Tech> = {
  TypeScript: { icon: siTypescript, symbols: [': string', '<T>', 'type', '?:', '=>', 'interface', 'as const', '| null'] },
  React: { icon: siReact, symbols: ['<App />', 'useState', '</>', 'props', '{ }', 'useEffect', 'key='] },
  Astro: { icon: siAstro, symbols: ['---', '<slot />', '.astro', 'client:load', '</>', 'props'] },
  'Node.js': { icon: siNodedotjs, symbols: ['npm i', 'await', 'import', '.listen()', 'async', '{ }', ':3000'] },
  NestJS: { icon: siNestjs, symbols: ['@Get()', '@Module', '@Injectable', '@Post()', '@Body()', 'DTO'] },
  Python: { icon: siPython, symbols: ['def', 'import', 'self', '[ : ]', 'lambda', '__init__', '**kwargs', 'None'] },
  PostgreSQL: { icon: siPostgresql, symbols: ['SELECT', 'JOIN', 'WHERE', '*', 'INDEX', 'GROUP BY', ';'] },
  MongoDB: { icon: siMongodb, symbols: ['{ _id }', '.find()', '$set', '$match', '[ ]', 'ObjectId'] },
  AWS: { icon: aws, symbols: ['S3', 'EC2', 'Lambda', 'IAM', 'RDS', 'arn:aws', 'us-east-1', 'CloudFront'] },
  Redis: { icon: siRedis, symbols: ['GET', 'SET', 'TTL', 'EXPIRE', 'PUB', 'SUB', 'INCR'] },
  Docker: { icon: siDocker, symbols: ['FROM', 'RUN', 'COPY', 'build', ':latest', 'CMD', '8080:80'] },
  'GitHub Actions': { icon: siGithubactions, symbols: ['on: push', 'jobs:', 'steps:', '✓', 'uses:', '.yml'] },
  Figma: { icon: siFigma, symbols: ['Frame', 'Aa', 'W 320', 'H 48', '○', '□', '◇', '100 %'] },
  Vue: { icon: siVuedotjs, symbols: ['v-if', 'v-for', 'ref()', '{{ }}', '@click', 'setup'] },
  'Next.js': { icon: siNextdotjs, symbols: ['app/', 'page.tsx', '<Link>', "'use client'", '[slug]', 'layout'] },
  GraphQL: { icon: siGraphql, symbols: ['query', 'mutation', '{ }', 'type', 'ID!', '[ ]'] },
  'Tailwind CSS': { icon: siTailwindcss, symbols: ['flex', 'p-4', 'md:', 'grid', 'gap-2', 'rounded'] },
  MySQL: { icon: siMysql, symbols: ['SELECT', 'INSERT', 'JOIN', 'WHERE', '*', ';'] },
  Laravel: { icon: siLaravel, symbols: ['Route::', '@if', 'artisan', '->', 'Eloquent', '{{ }}'] },
  PHP: { icon: siPhp, symbols: ['<?php', '$this', '->', 'echo', '[ ]', ';'] },
  Java: { icon: { path: siOpenjdk.path, hex: 'E76F00' }, symbols: ['class', 'public', 'void', '@Override', 'new', 'List<T>', 'record', ';'] },
  WordPress: { icon: siWordpress, symbols: ['add_action', 'the_post()', 'wp_head()', 'get_header', '[shortcode]', 'style.css'] },
  Strapi: { icon: siStrapi, symbols: ['/api', 'populate', 'content-type', 'draft', 'publish', 'slug'] },
  Flutter: { icon: siFlutter, symbols: ['Widget', 'build()', 'Row', 'Column', 'setState', '@override'] },
};
