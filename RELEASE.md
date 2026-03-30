# Release Readiness Checklist

This checklist must be completed before promoting any release to production.

## Pre-Release Quality Assurance

### Code Quality

- [ ] **Lint validation passes**
  ```bash
  pnpm lint
  ```
  - No ESLint warnings or errors
  - No formatting issues

- [ ] **TypeScript compilation succeeds**
  ```bash
  pnpm typecheck
  ```
  - No type errors
  - All types resolved correctly

- [ ] **Test suite passes**
  ```bash
  pnpm test
  ```
  - Unit tests green
  - Integration tests green
  - No test warnings

- [ ] **Build succeeds**
  ```bash
  pnpm build
  ```
  - Next.js build completes without errors
  - No critical warnings

### Functionality Testing

- [ ] **Authentication Flow**
  - [ ] Google OAuth sign-in works
  - [ ] Session persistence works across page reloads
  - [ ] Sign-out clears session
  - [ ] Protected routes redirect anonymous users
  - [ ] Post-login redirection (via ?next=) works

- [ ] **Donation Flow**
  - [ ] Payment intent creation succeeds
  - [ ] Stripe Elements mount correctly
  - [ ] Card submission processes without errors
  - [ ] Payment success page displays correctly
  - [ ] Donation history displays received donations

- [ ] **Webhook Processing**
  - [ ] Stripe webhooks are received
  - [ ] Events are processed idempotently
  - [ ] Duplicate events are rejected
  - [ ] Donation records persist correctly

- [ ] **AI Features**
  - [ ] AI provider is online (check `/api/system/health`)
  - [ ] Text generation requests succeed
  - [ ] Rate limiting blocks excessive requests
  - [ ] Error handling returns appropriate status codes

### Accessibility Compliance

- [ ] **WCAG 2.2 AA Compliance (Critical Journeys)**
  - [ ] Authentication page
    - [ ] Keyboard navigation works
    - [ ] Screen reader announces buttons and forms
    - [ ] Color contrast meets AA standard (4.5:1)
    - [ ] Focus indicators are visible
  
  - [ ] Donation page
    - [ ] Form labels associated with inputs
    - [ ] Stripe payment element is keyboard accessible
    - [ ] Error messages are announced
    - [ ] Tab order is logical
  
  - [ ] Dashboard page
    - [ ] Donation table has proper headers
    - [ ] Table is navigable with keyboard
    - [ ] Sign-out button is accessible
  
  - [ ] AI Playground page
    - [ ] Textarea has proper label
    - [ ] Output region is marked as live region
    - [ ] Results are announced on update

### Security Checks

- [ ] **Environment secrets configured**
  - [ ] `NEXT_PUBLIC_FIREBASE_*` set in deployment
  - [ ] `FIREBASE_ADMIN_*` set in deployment
  - [ ] `STRIPE_SECRET_KEY` set in deployment
  - [ ] `STRIPE_WEBHOOK_SECRET` set in deployment
  - [ ] `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` set (if using AI)

- [ ] **HTTPS enforced**
  - [ ] All API endpoints use HTTPS
  - [ ] Stripe redirects are HTTPS-only
  - [ ] Firebase enforces HTTPS

- [ ] **CORS configured correctly**
  - [ ] API endpoints accept self-referential requests
  - [ ] Stripe API calls validated on server
  - [ ] No overly permissive CORS headers

- [ ] **Sensitive data protected**
  - [ ] API secrets not exposed in client code
  - [ ] Firebase rules enforce user-scoped access
  - [ ] Donation records only visible to donating user

### Performance Checks

- [ ] **Lighthouse score acceptable**
  - [ ] Performance score > 80
  - [ ] Accessibility score > 85
  - [ ] Best Practices score > 85

- [ ] **Page load times**
  - [ ] Donation page loads in < 3s
  - [ ] Dashboard loads in < 2s
  - [ ] AI playground loads in < 2s

- [ ] **Bundle size**
  - [ ] No significant bloat from dependencies
  - [ ] JavaScript bundle under 200KB (gzipped)

### Documentation

- [ ] **README updated**
  - [ ] Setup instructions current
  - [ ] Environment variables documented
  - [ ] Deployment instructions provided

- [ ] **TESTING.md present and accurate**
  - [ ] Test running instructions work
  - [ ] Coverage requirements documented
  - [ ] Debugging tips included

- [ ] **Phase documentation complete**
  - [ ] Phase checklists all marked complete
  - [ ] ARD/TRD/PRD documents reflect final implementation
  - [ ] Roadmap reflects current status

### Deployment Verification

- [ ] **Staging deployment successful**
  - [ ] All services connected in staging
  - [ ] Webhook URLs updated for staging
  - [ ] Test transaction succeeds
  - [ ] No critical errors in logs

- [ ] **Pre-production sign-off**
  - [ ] Product owner approval
  - [ ] Security review completed
  - [ ] Performance approved

## Release Deployment

### Deployment Steps

1. **Create release branch**
   ```bash
   git checkout -b release/v1.0.0
   ```

2. **Update version**
   - Update `package.json` version
   - Create release notes documentation

3. **Run final quality checks**
   ```bash
   pnpm lint && pnpm typecheck && pnpm test && pnpm build
   ```

4. **Commit release changes**
   ```bash
   git add -A
   git commit -m "chore: release v1.0.0"
   git tag v1.0.0
   ```

5. **Push to main**
   ```bash
   git push origin release/v1.0.0
   git push origin v1.0.0
   ```

6. **Deploy to production**
   - Via GitHub Actions deployment workflow
   - Or manual deployment to hosting platform

### Post-Deployment Verification

- [ ] **Application loads without errors**
- [ ] **All features functional in production**
- [ ] **Health check endpoint returns 200**
  ```bash
  curl https://your-domain.com/api/system/health
  ```
- [ ] **Monitoring and alerts active**
- [ ] **Error tracking (e.g., Sentry) receiving reports**

## Rollback Plan

If critical issues detected post-deployment:

1. **Identify issue**
   - Check error logs
   - Review recent changes
   - Verify with users

2. **Prepare rollback**
   ```bash
   git revert <problematic-commit-hash>
   pnpm build
   ```

3. **Deploy rollback**
   - Redeploy previous stable version
   - Notify stakeholders

4. **Post-mortem**
   - Document what went wrong
   - Add additional tests to prevent recurrence
   - Update deployment checklist

## Sign-Off

- [ ] QA Lead: _________________________ Date: _______
- [ ] Product Manager: _________________ Date: _______
- [ ] Engineering Lead: ________________ Date: _______

---

**Last Updated:** 2026-03-30

## Quick Reference

### One-Command Release Validation
```bash
# Run all quality gates
pnpm lint && pnpm typecheck && pnpm test && pnpm build && echo "✅ All systems go!"
```

### Common Pre-Release Issues

| Issue | Solution |
|-------|----------|
| Lint errors | Run `pnpm lint --fix` |
| Type errors | Run `pnpm typecheck` and fix reported issues |
| Test failures | Run `pnpm test --watch` to debug |
| Build errors | Check `pnpm build` output for hints |
| Missing env vars | Verify all NEXT_PUBLIC_* and private vars set |
| Performance regression | Check bundle size with `npm-bundle-size` |
