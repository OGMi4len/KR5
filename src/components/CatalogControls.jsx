import Icon from './Icon.jsx'

export default function CatalogControls({ filters, categories, change }) {
  return <div className="catalog-controls">
    <label className="searchbox"><Icon name="search" size={20} />
      <input type="search" aria-label="Поиск по названию" placeholder="Поиск по названию"
        value={filters.query} onChange={event => change('q', event.target.value)} />
    </label>
    <label>Категория<select value={filters.category} onChange={event => change('category', event.target.value)}>
      <option value="">Все категории</option>
      {categories.map(category => <option key={category}>{category}</option>)}
    </select></label>
    <label>Сортировка<select value={filters.sort} onChange={event => change('sort', event.target.value)}>
      <option value="">По умолчанию</option><option value="asc">Сначала дешевле</option>
      <option value="desc">Сначала дороже</option><option value="name">По названию</option>
    </select></label>
  </div>
}
