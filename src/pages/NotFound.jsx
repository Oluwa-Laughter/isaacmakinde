import { Icon } from "../components/Icons";

export default function NotFound() {
  return (
    <header className="page-head shell not-found">
      <h1>Nothing here<em>.</em></h1>
      <p>This page does not exist, or it has moved.</p>
      <a className="button button-primary" href="/">Go home <Icon.Right aria-hidden="true" /></a>
    </header>
  );
}
