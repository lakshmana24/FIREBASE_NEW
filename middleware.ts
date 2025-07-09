import createMiddleware from 'next-intl/middleware';
 
export default createMiddleware({
  locales: ['en', 'ta', 'kn'],
  defaultLocale: 'en'
});
 
export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};
