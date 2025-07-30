


import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('adminToken')?.value;
  console.log('Cookie auth_token:', token); 
  console.log('All cookies:', request.cookies.getAll()); 

  if (!token) {
    console.log('No token found, redirecting to /login');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};




// const middleware = () => {
  
// }

// export default middleware
