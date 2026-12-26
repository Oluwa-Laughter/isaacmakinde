/** A link that leaves the site. */
export default function Ext({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}
