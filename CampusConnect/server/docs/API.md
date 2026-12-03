# CampusConnect API Documentation

Base URL: `/api/v1`

## Response & Pagination Conventions

- **Success**: `{ "success": true, "message": "...", "data": ... }`
- **Error**: `{ "success": false, "message": "...", "errors": [...] }`
- **Pagination**: List endpoints accept `?page=1&limit=10` (max `limit` = `50`) and return `data.items` + `data.pagination`.
- **Auth**: `Authorization: Bearer <accessToken>` (15m TTL). Refresh token is stored hashed in DB and sent as an `httpOnly` cookie (`refreshToken`, 7d TTL, rotated on use).

---

## Health
- `GET /api/v1/health` — Public health check returning `{ status, database: "connected" | "disconnected", environment, uptime, timestamp }`.

## Auth (`/api/v1/auth`)
- `POST /register` — Register a student (`name`, `email`, `password`, `collegeId` or `collegeCode`).
- `POST /login` — Authenticate and receive `accessToken` + `refreshToken` cookie.
- `POST /refresh` — Rotate refresh token cookie and issue new `accessToken`.
- `POST /logout` — Revoke refresh token and clear cookie.
- `GET /me` — Get current authenticated user.
- `PATCH /change-password` — Update password (revokes all refresh sessions).
- `POST /forgot-password` — Generate password reset token.
- `POST /reset-password` — Reset password with token.

## Users (`/api/v1/users`)
- `GET /` — Search/filter students in same college (`q`, `department`, `skill`, `graduationYear`).
- `GET /:id` — Get student profile (same college enforced).
- `PATCH /me` — Update own profile (`name`, `department`, `graduationYear`, `bio`, `skills`, `interests`, `avatarUrl`, `githubUrl`, `linkedinUrl`).

## Connections (`/api/v1/connections`)
- `GET /` — List accepted connections.
- `GET /requests` — List incoming pending requests.
- `POST /request/:recipientId` — Send connection request (same college).
- `PATCH /:id/respond` — Accept or reject (`{ action: "accept" | "reject" }`).
- `DELETE /:id` — Remove connection or cancel request.

## Projects (`/api/v1/projects`)
- `POST /` — Create project.
- `GET /` — List/filter projects in same college (`status`, `tag`, `q`).
- `GET /:id` — Get project details.
- `PATCH /:id` — Update project (owner only).
- `DELETE /:id` — Delete project (owner or college admin).
- `POST /:id/join-requests` — Request to join project.
- `GET /:id/join-requests` — List join requests (owner only).
- `PATCH /join-requests/:requestId/respond` — Accept/reject join request (owner only).

## Teams (`/api/v1/teams`)
- `POST /` — Create team.
- `GET /` — List teams in same college.
- `GET /:id` — Get team details.
- `POST /:id/members` — Add member (leader only, same college).
- `DELETE /:id/members/:userId` — Remove member (leader or self).

## Posts & Comments (`/api/v1/posts`)
- `POST /` — Create post (`general`, `announcement`, `idea`, `opportunity`).
- `GET /` — List/filter posts in same college.
- `GET /:id` — Get post details.
- `DELETE /:id` — Delete post (author or admin).
- `POST /:id/like` — Toggle like.
- `POST /:id/comments` — Add comment.
- `GET /:id/comments` — List comments.

## Events (`/api/v1/events`)
- `POST /` — Create event.
- `GET /` — List events (`?upcoming=true`).
- `GET /:id` — Get event details.
- `POST /:id/register` — Register for event.
- `DELETE /:id/register` — Unregister from event.

## Messages & Notifications
- `POST /api/v1/messages` — Send direct message (same college).
- `GET /api/v1/messages/:userId` — Get conversation history.
- Socket.io (`/`): JWT handshake via `socket.handshake.auth.token`, emits `chat:message` on `chat:send`.
- `GET /api/v1/notifications` — List notifications (`?unreadOnly=true`).
- `PATCH /api/v1/notifications/read-all` — Mark all read.
- `PATCH /api/v1/notifications/:id/read` — Mark one read.

## Reports & Admin
- `POST /api/v1/reports` — Submit moderation report.
- `GET /api/v1/reports` — List reports (`college_admin`, `super_admin`).
- `PATCH /api/v1/reports/:id/resolve` — Resolve report (`college_admin`, `super_admin`).
- `POST /api/v1/admin/colleges` — Create college (`super_admin`).
- `GET /api/v1/admin/colleges` — List colleges (`super_admin`).
- `POST /api/v1/admin/college-admins` — Create college admin (`super_admin`).
- `GET /api/v1/admin/analytics` — Platform analytics (`super_admin`).
- `PATCH /api/v1/admin/users/:id/suspend` — Suspend/unsuspend user (`college_admin`, `super_admin`).
- `GET /api/v1/admin/college-analytics` — College analytics (`college_admin`, `super_admin`).
