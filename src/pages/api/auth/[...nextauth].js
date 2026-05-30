import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import sql from '../../../lib/db';

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const emailLower = credentials?.email?.toLowerCase().trim();
        if (emailLower === 'quintexxsolutions@gmail.com' && credentials?.password === process.env.ADMIN_PASSWORD) {
          return { id: 'admin', name: 'Quintexx Admin', email: 'quintexxsolutions@gmail.com' };
        }
        const users = await sql`SELECT * FROM users WHERE email = ${credentials.email} LIMIT 1`;
        const user = users[0];
        if (!user) throw new Error('No account found with this email');
        if (!user.password) throw new Error('Password not set for this account');
        const valid = await bcrypt.compare(credentials.password, user.password);
        if (!valid) throw new Error('Incorrect password');
        return { id: user.id, name: user.name, email: user.email };
      }
    })
  ],
  callbacks: {
    async session({ session }) {
      return session;
    }
  },
  pages: { signIn: '/login' },
  secret: process.env.NEXTAUTH_SECRET,
});
