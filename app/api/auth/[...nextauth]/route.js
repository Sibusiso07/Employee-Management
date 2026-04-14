import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import pool from "@/lib/db";
import bcrypt from "bcrypt";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: {},
        password: {}
      },
      async authorize(credentials) {
        const { username, password } = credentials;

        const result = await pool.query(
          `SELECT u.*, e.first_name, e.last_name
           FROM users u
           JOIN employees e ON u.employee_id = e.employee_id
           WHERE u.username = $1 AND u.deleted_at IS NULL`,
          [username]
        );

        const user = result.rows[0];

        if (!user) throw new Error("User not found");

        const valid = await bcrypt.compare(password, user.password_hash);
        if (!valid) throw new Error("Invalid password");

        // GET ROLES
        const rolesRes = await pool.query(
          `SELECT r.name
           FROM user_roles ur
           JOIN roles r ON ur.role_id = r.id
           WHERE ur.user_id = $1`,
          [user.id]
        );

        user.roles = rolesRes.rows.map(r => r.name);

        return user;
      }
    })
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.roles = user.roles;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.roles = token.roles;
      return session;
    }
  },

  session: {
    strategy: "jwt"
  },

  secret: process.env.NEXTAUTH_SECRET
});

export { handler as GET, handler as POST };