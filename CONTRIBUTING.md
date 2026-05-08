# Contributing

## Development Setup

```bash
npm install
npm run dev
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'feat: add your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request against `main`

## Code Standards

- TypeScript strict mode
- No unused imports or variables
- Components in `src/components/`, pages in `src/pages/`
- Use design system components from `src/components/ui.tsx`

## Security

- Never commit secrets or credentials
- All PRs are scanned by Gitleaks and CodeQL
