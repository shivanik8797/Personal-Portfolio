import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight } from 'lucide-react';
const items = [['Home', '/#home'], ['About', '/#about'], ['Skills', '/#skills'], ['All projects', '/projects'], ['Experience', '/#experience'], ['Certificates', '/#certificates'], ['GitHub', '/#github'], ['Contact', '/#contact'], ['Resume', '/resume']];
export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const ref = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog)
      return;
    if (open && !dialog.open) {
      setQuery('');
      dialog.showModal();
    }
    else if (!open && dialog.open)
      dialog.close();
  }, [open]);
  return <dialog

    ref={ref}

    className="command-dialog"

    onCancel={onClose}

    onClick={e => {
      if (e.target === ref.current)
        onClose();
    }}

  >
    <div className="command-inner">
      <div className="search-box">
        <Search size={18} />
        <input

          aria-label="Search navigation"

          value={query}

          onChange={e => setQuery(e.target.value)}

          placeholder="Go to a section…"

          autoFocus

        />
        <button onClick={onClose} className="icon-button" aria-label="Close">
          <X size={18} />
        </button>
      </div>
      <div className="command-results">
        {items.filter(([label]) => label.toLowerCase().includes(query.toLowerCase())).map(([label, path]) => <button key={path} onClick={() => {
          navigate(path);
          onClose();
        }}>
          {label}
          <ArrowUpRight size={16} />
        </button>)}
      </div>
    </div>
  </dialog>;
}
