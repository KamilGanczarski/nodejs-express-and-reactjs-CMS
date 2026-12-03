import { fetchPagesByUserId } from '../../controllers/api/page';

export const publicPages = [
  'page', 'offer', 'portfolio', 'portfolio history wedding', 'blog'
];

// Check permission to access to page
export const pagePermission = async (page, user) => {
  // Check for public page
  if (publicPages.includes(page)) {
    return true;
  }

  // If user session isn't set
  if (!user.userId) {
    return false;
  }

  // Check if user contain this page
  const Pages: any = await fetchPagesByUserId(user.userId);
  const Page = Pages.find(pageObj => pageObj.url = page);
  if (Page) {
    return true;
  }

  return false;
}
