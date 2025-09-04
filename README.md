# 🔐 Next.js Auth Example (Register + Login with NextAuth Credentials)

A simple authentication example using **Next.js 13 App Router**, **NextAuth.js**, and **bcrypt**.  
It includes:

- ✅ User registration (`/api/register`)
- ✅ Login with **NextAuth Credentials Provider**
- ✅ Password hashing with `bcrypt`
- ✅ In-memory user store (temporary — no database yet)

---

## 📂 Project Structure
/app
/api
/auth/[…nextauth]/route.ts   # NextAuth credentials setup
/register/route.ts             # Register new users
/page.tsx                        # Auth UI (signup + login forms)

/lib
users.ts                         # In-memory user “database”

1. Register
	•	POST /api/register with { name, email, password }
	•	Password gets hashed with bcrypt
	•	User stored in lib/users.ts (temporary memory)

2. Login
	•	Uses NextAuth Credentials Provider
	•	Checks user by email
	•	Verifies password using bcrypt.compare
	•	Returns NextAuth session if valid

