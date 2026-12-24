/** @type {import('./core/types').SiteConfig} */
export default {
  name: 'Kyverno',
  title: 'Kyverno 한국어 가이드',
  description: 'Kyverno 공식 문서(policy-types)의 한국어 번역입니다.',
  translatedAt: '2026-11-12',
  upstream: {
    origin: 'https://kyverno.io',
    repo: 'https://github.com/kyverno/website',
    branch: 'main',
    docsPath: 'src/content/docs/docs',
    commit: 'eb7c94bb94153c0501855b251c9ba2e723b419df',
    version: 'v1.20',
  },
  github: 'https://github.com/kyverno/kyverno',
  extraFrontmatter: ['excerpt'],
  sidebar: [
    { label: '소개', collapsed: true, items: [{ autogenerate: { directory: 'docs/introduction' } }] },
    { label: '설치', collapsed: true, items: [{ autogenerate: { directory: 'docs/installation' } }] },
    { label: '정책 유형', items: [{ autogenerate: { directory: 'docs/policy-types' } }] },
    { label: '가이드', collapsed: true, items: [{ autogenerate: { directory: 'docs/guides' } }] },
    { label: '레퍼런스', collapsed: true, items: [{ autogenerate: { directory: 'docs/reference' } }] },
    { label: 'Kyverno CLI', collapsed: true, items: [{ autogenerate: { directory: 'docs/kyverno-cli' } }] },
    { label: '서브프로젝트', collapsed: true, items: [{ autogenerate: { directory: 'docs/subprojects' } }] },
    { label: 'CRD', collapsed: true, items: [{ autogenerate: { directory: 'docs/crds' } }] },
  ],
}
