import '../reference.css';
import routeStyles from '../route-styles.json';
import { HOME_BODY_CLASS } from '../home-body-class';
import './preview.css';
export const metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }) {
  return <html lang="da"><head><link rel="stylesheet" href={routeStyles.home} /></head><body className={`${HOME_BODY_CLASS} lene-preview`}>{children}</body></html>;
}
