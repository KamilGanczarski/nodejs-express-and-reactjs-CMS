import { fetchPagesByUserId } from '../../controllers/api/page';
import { TokenUser } from '../../interfaces/interfaces';

export const publicPages = [
  'page', 'offer', 'portfolio', 'portfolio history wedding', 'blog'
];

// Check permission to access to page
export const pagePermission = async (pageName: string, user: TokenUser) => {
  // Check for public page
  if (publicPages.includes(pageName)) {
    return true;
  }

  // If user session isn't set
  if (!user.userId) {
    return false;
  }

  // Check if user contain this page
  const pages: any[] = await fetchPagesByUserId(user.userId);
  const page = pages.find(pageObj => pageObj.url === pageName);
  if (page) {
    return true;
  }

  return false;
}
