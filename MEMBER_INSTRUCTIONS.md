# Member 4 package — Admin API
Branch: `feature/member-4-admin-api`
Copy the files. Requires Member 5 schema; waitlist view also depends on Member 1's table.
Integration lead mounts `app.use('/api/admin', require('./routes/admin.routes'));`
Admin header for local demo: `x-user-id: 99`, `x-role: ADMIN`.
Endpoints: GET `/api/admin/trips/:tripId/waitlist`, GET `/api/admin/audit`.
Commit:
`git add src/controllers/admin.controller.js src/routes/admin.routes.js`
`git commit -m "feat: add admin waitlist and audit endpoints"`
`git push origin feature/member-4-admin-api`
