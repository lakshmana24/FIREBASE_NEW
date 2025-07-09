import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
// This middleware is a no-op and can be removed if not needed for other purposes.
export function middleware(request: NextRequest) {
  return NextResponse.next()
}
 
export const config = {
  matcher: [],
};
