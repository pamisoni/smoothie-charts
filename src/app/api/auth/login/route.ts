// Example: src/app/api/auth/login/route.ts
import { withAxiom, AxiomRequest } from 'next-axiom';
import { NextResponse } from 'next/server';
import { logger } from '@/app/_lib/logger'; // Import your logger

export const POST = withAxiom(async (req: AxiomRequest) => {
  // Log request details automatically via withAxiom
  logger.info('Login attempt received');

  const { email, password } = await req.json();

  // Simulate authentication
  if (email === 'test@example.com' && password === 'password') {
    logger.info('User logged in successfully', { userId: email });
    return NextResponse.json({ success: true, message: 'Logged in!' });
  } else {
    logger.warn('Failed login attempt', { email });
    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  }
});