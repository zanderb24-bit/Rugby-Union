import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label}>
            {!isLast ? <Link to={item.path}>{item.label}</Link> : <span>{item.label}</span>}
            {!isLast && <span className="crumb-separator">/</span>}
          </span>
        );
      })}
    </nav>
  );
}
