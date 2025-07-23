
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { parse } from "cookie";

export function middleware(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = parse(cookieHeader);
  const token = cookies["adminToken"];

  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");

  if (isAdminRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};



// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';
// import middleware from "next-auth/middleware";

//  export async function middleware(request: NextRequest) {
//   const token = request.cookies.get('adminToken')?.value;
//   console.log('Middleware: Path =', request.nextUrl.pathname, 'adminToken =', token || 'not found');

//   const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');

//   if (isAdminRoute && !token) {
//     console.log('Redirecting to /login due to missing adminToken');
//     return NextResponse.redirect(new URL('/login', request.url));
//   }

//   if (isAdminRoute && token) {
//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/verify`, {
//         method: 'GET',
//         headers: {
//           Cookie: `adminToken=${token}`,
//         },
//         credentials: 'include',
//       });

//       if (!response.ok) {
//         console.log('Redirecting to /login due to invalid adminToken');
//         return NextResponse.redirect(new URL('/login', request.url));
//       }

//       return NextResponse.next();
//     } catch (error) {
//       console.error('Middleware error:', error);
//       return NextResponse.redirect(new URL('/login', request.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ['/admin/:path*'],
// };



// const middleware = () => {
 
// }

// export default middleware