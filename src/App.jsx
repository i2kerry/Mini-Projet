import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import './App.css'

const products = [
  { id: 'lampe-alba', name: 'Lampe Alba', price: 89, category: 'Luminaires', type: 'lamp', tone: 'sage', description: 'Une lumière douce et une silhouette sculpturale en céramique mate.', material: 'Céramique et lin', color: 'Sauge', dimensions: 'H 42 × Ø 28 cm', badge: 'Bestseller' },
  { id: 'vase-elsa', name: 'Vase Elsa', price: 39, category: 'Décoration', type: 'vase', tone: 'clay', description: 'Un vase aux courbes organiques, façonné pour accueillir une belle branche ou se suffire à lui-même.', material: 'Grès émaillé', color: 'Terre cuite', dimensions: 'H 24 × Ø 16 cm' },
  { id: 'suspension-oka', name: 'Suspension Oka', price: 129, category: 'Luminaires', type: 'pendant', tone: 'sand', description: 'Un abat-jour généreux qui diffuse une lumière chaleureuse au-dessus de la table.', material: 'Rotin naturel', color: 'Naturel', dimensions: 'H 32 × Ø 46 cm', badge: 'Nouveau' },
  { id: 'coussin-sable', name: 'Coussin Sable', price: 29, category: 'Textiles', room: 'Salon', type: 'cushion', tone: 'sand', description: 'Une texture douce et naturelle pour apporter confort et relief au canapé.', material: 'Lin et coton', color: 'Sable', dimensions: '45 × 45 cm' },
  { id: 'lampe-noma', name: 'Lampe Noma', price: 75, category: 'Luminaires', type: 'tablelamp', tone: 'clay', description: 'Une petite lampe d’appoint en céramique, parfaite sur une table de chevet.', material: 'Céramique', color: 'Argile', dimensions: 'H 31 × Ø 20 cm' },
  { id: 'plateau-lune', name: 'Plateau Lune', price: 34, category: 'Décoration', type: 'tray', tone: 'sage', description: 'Un plateau aux lignes douces pour rassembler vos petits objets préférés.', material: 'Bois de frêne', color: 'Naturel', dimensions: '30 × 20 cm' },
  { id: 'plaid-nuage', name: 'Plaid Nuage', price: 59, category: 'Textiles', room: 'Salon', type: 'throw', tone: 'rose', description: 'Un plaid léger et moelleux à garder près de soi toute l’année.', material: 'Coton recyclé', color: 'Rose poudré', dimensions: '130 × 170 cm' },
  { id: 'miroir-arc', name: 'Miroir Arc', price: 119, category: 'Décoration', type: 'mirror', tone: 'sand', description: 'Un miroir mural à la forme arquée qui agrandit visuellement la pièce.', material: 'Bois et verre', color: 'Chêne clair', dimensions: 'H 65 × L 42 cm' },
]

const categories = ['Tout voir', 'Luminaires', 'Salon', 'Textiles', 'Décoration']
const formatPrice = (value) => `${value.toFixed(2).replace('.', ',')} €`

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'search') return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg>
  if (name === 'bag') return <svg {...common}><path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>
  if (name === 'user') return <svg {...common}><circle cx="12" cy="8" r="3.4"/><path d="M5.5 20c.4-3.4 2.6-5.2 6.5-5.2s6.1 1.8 6.5 5.2"/></svg>
  if (name === 'arrow') return <svg {...common}><path d="M4 12h15M13 5l7 7-7 7"/></svg>
  if (name === 'plus') return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>
  if (name === 'minus') return <svg {...common}><path d="M5 12h14"/></svg>
  if (name === 'check') return <svg {...common}><path d="m5 12 4 4L19 6"/></svg>
  return null
}

function ProductArt({ product, className = '' }) {
  return (
    <div className={`product-art art-${product.type} tone-${product.tone} ${className}`} aria-label={`Illustration : ${product.name}`} role="img">
      <span className="art-sun" />
      <span className="art-object"><i /><b /></span>
      <span className="art-ground" />
    </div>
  )
}

function Header({ cartCount }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  function submitSearch(event) {
    event.preventDefault()
    navigate(`/catalogue${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
    setMenuOpen(false)
  }
  return (
    <>
      <div className="announcement">Une maison plus douce commence ici <span>·</span> Livraison offerte dès 100 €</div>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Maison, accueil">maison<span>.</span></Link>
        <button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">☰</button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navigation principale">
          <Link to="/catalogue?category=Salon" onClick={() => setMenuOpen(false)}>Salon</Link>
          <Link to="/catalogue?category=Luminaires" onClick={() => setMenuOpen(false)}>Luminaires</Link>
          <Link to="/catalogue?category=Textiles" onClick={() => setMenuOpen(false)}>Textiles</Link>
          <Link to="/catalogue?category=Décoration" onClick={() => setMenuOpen(false)}>Décoration</Link>
        </nav>
        <form className="header-search" onSubmit={submitSearch} role="search">
          <Icon name="search" size={17}/><input aria-label="Rechercher un produit" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un produit..."/><button aria-label="Lancer la recherche"><Icon name="arrow" size={16}/></button>
        </form>
        <div className="header-actions"><button className="icon-button account-button" aria-label="Compte"><Icon name="user"/><span>Compte</span></button><Link className="icon-button bag-link" to="/panier" aria-label={`Panier, ${cartCount} article(s)`}><Icon name="bag"/><span>Panier</span><b>{cartCount}</b></Link></div>
      </header>
    </>
  )
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <Link to={`/produit/${product.id}`} className="product-image-link" aria-label={`Voir ${product.name}`}>
        <ProductArt product={product}/>
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </Link>
      <div className="product-card-info"><div><Link className="product-name" to={`/produit/${product.id}`}>{product.name}</Link><p>{product.category}</p></div><strong>{formatPrice(product.price)}</strong></div>
      <button className="quick-add" onClick={() => onAdd(product.id)}><Icon name="plus" size={16}/> Ajouter</button>
    </article>
  )
}

function Footer() {
  return <footer className="site-footer"><Link className="brand" to="/">maison<span>.</span></Link><p>Des objets choisis pour une maison qui vous ressemble.</p><span>© 2026 Maison Décor</span></footer>
}

function HomePage({ onAdd }) {
  const featured = [products[0], products[1], products[2], products[3]]
  const categoryTiles = [
    { title: 'Salon', detail: 'Des essentiels pour ralentir', category: 'Salon', art: 'living' },
    { title: 'Luminaires', detail: 'Une lumière plus douce', category: 'Luminaires', art: 'lighting' },
    { title: 'Textiles', detail: 'Textures à vivre', category: 'Textiles', art: 'textile' },
    { title: 'Décoration', detail: 'Les petits détails', category: 'Décoration', art: 'objects' },
  ]
  return <main>
    <section className="hero page-width">
      <div className="hero-copy"><span className="eyebrow">COLLECTION · DOUCEUR NATURELLE</span><h1>La beauté<br/>du quotidien.</h1><p>Des pièces choisies pour une maison chaleureuse, simple et vraiment à vous.</p><Link className="button button-primary" to="/catalogue">Découvrir la collection <Icon name="arrow" size={17}/></Link><span className="hero-note">Des matières naturelles · Des objets faits pour durer</span></div>
      <div className="hero-scene" aria-label="Illustration d’un intérieur doux" role="img"><div className="hero-window"><span/></div><div className="hero-plant"><i/><i/><b/></div><div className="hero-table"><i/><b/></div><div className="hero-vase"/><div className="hero-lamp"><i/><b/></div><span className="hero-art-caption">Les petits détails font la maison.</span></div>
    </section>
    <section className="section page-width category-section"><div className="section-heading"><div><span className="eyebrow">À CHACUN SON ESPACE</span><h2>Explorer les catégories</h2></div><Link className="text-link" to="/catalogue">Tout découvrir <Icon name="arrow" size={16}/></Link></div><div className="category-grid">{categoryTiles.map((category) => <Link key={category.title} to={`/catalogue?category=${encodeURIComponent(category.category)}`} className={`category-tile category-${category.art}`}><span className="category-art"/><span className="category-copy"><strong>{category.title}</strong><small>{category.detail}</small></span><span className="category-arrow"><Icon name="arrow" size={17}/></span></Link>)}</div></section>
    <section className="section page-width featured-section"><div className="section-heading"><div><span className="eyebrow">CHOISIS AVEC SOIN</span><h2>Nos coups de cœur</h2></div><Link className="text-link" to="/catalogue">Voir tous les objets <Icon name="arrow" size={16}/></Link></div><div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd}/>)}</div></section>
    <section className="quote-band"><p>« Le beau n’a pas besoin d’en faire trop. »</p><span>Des formes simples, des matières sincères.</span></section>
    <section className="newsletter page-width"><div><span className="eyebrow">LA LETTRE MAISON</span><h2>Un peu d’inspiration<br/>dans votre boîte mail.</h2></div><form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); window.alert('Merci, votre inscription est enregistrée.') }}><label className="sr-only" htmlFor="newsletter-email">Votre e-mail</label><input id="newsletter-email" type="email" placeholder="Votre adresse e-mail" required/><button className="button button-dark">Je m’inscris <Icon name="arrow" size={16}/></button></form></section>
  </main>
}

function CatalogPage({ onAdd }) {
  const [params, setParams] = useSearchParams()
  const categoryParam = params.get('category') || 'Tout voir'
  const queryParam = params.get('q') || ''
  const category = categoryParam
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(200)
  const visibleProducts = useMemo(() => {
    let list = products.filter((product) => {
      const categoryMatches = category === 'Tout voir' || product.category === category || product.room === category
      const queryMatches = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(queryParam.toLowerCase())
      return categoryMatches && queryMatches && product.price <= maxPrice
    })
    if (sort === 'price-asc') list = [...list].sort((a,b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a,b) => b.price - a.price)
    if (sort === 'name') list = [...list].sort((a,b) => a.name.localeCompare(b.name, 'fr'))
    return list
  }, [category, queryParam, maxPrice, sort])
  function chooseCategory(value) {
    const next = new URLSearchParams(params)
    if (value === 'Tout voir') next.delete('category'); else next.set('category', value)
    setParams(next)
  }
  return <main className="page-width inner-page"><div className="breadcrumbs"><Link to="/">Accueil</Link><span>/</span><span>Catalogue</span></div><div className="catalog-heading"><div><span className="eyebrow">LA SÉLECTION MAISON</span><h1>{category === 'Tout voir' ? 'Tous nos objets' : category}</h1><p>Des formes simples et des matières naturelles pour votre intérieur.</p></div><label className="sort-select">Trier par <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Nos favoris</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option><option value="name">Nom</option></select></label></div>
    {queryParam && <p className="search-result-note">Résultats pour <strong>« {queryParam} »</strong> <button onClick={() => setParams({})}>Effacer</button></p>}
    <div className="catalog-layout"><aside className="filters"><div className="filter-title"><h2>Filtrer par</h2><button onClick={() => { setMaxPrice(200); chooseCategory('Tout voir') }}>Réinitialiser</button></div><fieldset><legend>Catégorie</legend>{categories.map((item) => <label className="check-row" key={item}><input type="radio" name="category" checked={category === item} onChange={() => chooseCategory(item)}/><span>{item}</span></label>)}</fieldset><fieldset><legend>Prix maximum</legend><div className="price-label"><span>0 €</span><strong>{maxPrice} €</strong></div><input className="range" type="range" min="20" max="200" step="1" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))}/></fieldset><div className="filter-note"><span>Notre sélection</span><p>Des matières durables, des objets faits pour accompagner votre quotidien.</p></div></aside><section className="catalog-results" aria-live="polite"><div className="results-count">{visibleProducts.length} objet{visibleProducts.length !== 1 ? 's' : ''}</div>{visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd}/>)}</div> : <div className="empty-state"><h2>Aucun objet trouvé</h2><p>Essayez une autre recherche ou réinitialisez vos filtres.</p><button className="button button-primary" onClick={() => { setParams({}); setMaxPrice(200) }}>Voir tout le catalogue</button></div>}</section></div>
  </main>
}

function ProductPage({ onAdd }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  if (!product) return <NotFoundPage/>
  function add() { onAdd(product.id, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 2200) }
  return <main className="page-width inner-page"><div className="breadcrumbs"><Link to="/">Accueil</Link><span>/</span><Link to={`/catalogue?category=${encodeURIComponent(product.category)}`}>{product.category}</Link><span>/</span><span>{product.name}</span></div><section className="product-detail"><div className="product-gallery"><ProductArt product={product} className="product-main-art"/><div className="gallery-thumbs"><ProductArt product={product}/><ProductArt product={{...product, tone:'sand'}}/><ProductArt product={{...product, tone:'sage'}}/><ProductArt product={{...product, type:'vase'}}/></div></div><div className="product-detail-info"><span className="eyebrow">{product.category.toUpperCase()} · MAISON</span><h1>{product.name}</h1><div className="rating"><span>★★★★★</span><small>4,8 · 18 avis</small></div><div className="detail-price">{formatPrice(product.price)}</div><p className="detail-description">{product.description}</p><div className="detail-specs"><div><span>Matière</span><strong>{product.material}</strong></div><div><span>Couleur</span><strong>{product.color}</strong></div><div><span>Dimensions</span><strong>{product.dimensions}</strong></div></div><div className="stock"><span/> En stock · Expédié sous 2 à 4 jours</div><div className="purchase-row"><div className="quantity-control"><button aria-label="Diminuer la quantité" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Icon name="minus" size={15}/></button><span>{quantity}</span><button aria-label="Augmenter la quantité" onClick={() => setQuantity((value) => value + 1)}><Icon name="plus" size={15}/></button></div><button className="button button-primary add-to-cart" onClick={add}>{added ? <><Icon name="check" size={18}/> Ajouté au panier</> : <>Ajouter au panier <Icon name="bag" size={17}/></>}</button></div><p className="delivery-note">Livraison offerte dès 100 € d’achat · Retours sous 30 jours</p><details className="product-accordion"><summary>Description et entretien</summary><p>Chaque pièce est sélectionnée pour ses matières et sa finition. Nettoyer avec un chiffon doux et sec.</p></details></div></section><section className="section related-section"><div className="section-heading"><div><span className="eyebrow">À ASSOCIER</span><h2>Pour compléter votre intérieur</h2></div></div><div className="product-grid">{products.filter((item) => item.id !== product.id).slice(0,4).map((item) => <ProductCard key={item.id} product={item} onAdd={onAdd}/>)}</div></section></main>
}

function CartPage({ cart, updateQuantity, removeItem, onAdd }) {
  const navigate = useNavigate()
  const cartProducts = cart.map((entry) => ({ ...products.find((product) => product.id === entry.id), quantity: entry.quantity })).filter((item) => item.id)
  const subtotal = cartProducts.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 6.9
  const total = subtotal + shipping
  if (!cartProducts.length) return <main className="page-width inner-page"><div className="breadcrumbs"><Link to="/">Accueil</Link><span>/</span><span>Panier</span></div><div className="empty-cart"><div className="empty-bag"><Icon name="bag" size={34}/></div><span className="eyebrow">VOTRE SÉLECTION</span><h1>Votre panier est encore vide.</h1><p>Les objets qui vous plaisent vous attendent dans notre sélection.</p><Link className="button button-primary" to="/catalogue">Découvrir la boutique <Icon name="arrow" size={16}/></Link></div><section className="section"><div className="section-heading"><div><span className="eyebrow">À DÉCOUVRIR</span><h2>Nos favoris du moment</h2></div></div><div className="product-grid">{products.slice(0,4).map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd}/>)}</div></section></main>
  return <main className="page-width inner-page"><div className="breadcrumbs"><Link to="/">Accueil</Link><span>/</span><span>Panier</span></div><div className="cart-heading"><div><span className="eyebrow">VOTRE SÉLECTION</span><h1>Votre panier<span className="cart-count-inline"> · {cartProducts.length} article{cartProducts.length > 1 ? 's' : ''}</span></h1></div><Link className="text-link" to="/catalogue">Continuer mes achats <Icon name="arrow" size={16}/></Link></div><div className="cart-layout"><section className="cart-items">{cartProducts.map((item) => <article className="cart-item" key={item.id}><Link to={`/produit/${item.id}`}><ProductArt product={item}/></Link><div className="cart-item-info"><Link to={`/produit/${item.id}`} className="product-name">{item.name}</Link><span>{item.color} · {item.material}</span><div className="quantity-control"><button aria-label="Diminuer la quantité" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Icon name="minus" size={14}/></button><span>{item.quantity}</span><button aria-label="Augmenter la quantité" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Icon name="plus" size={14}/></button></div><button className="remove-item" onClick={() => removeItem(item.id)}>Retirer</button></div><strong className="cart-item-price">{formatPrice(item.price * item.quantity)}</strong></article>)}<details className="promo-code"><summary>Vous avez un code de réduction ?</summary><form onSubmit={(event) => { event.preventDefault(); window.alert('Le code sera vérifié lors de la commande.') }}><input placeholder="Votre code" aria-label="Code de réduction"/><button className="button button-outline">Appliquer</button></form></details></section><aside className="order-summary"><h2>Récapitulatif</h2><div><span>Sous-total</span><span>{formatPrice(subtotal)}</span></div><div><span>Livraison</span><span>{shipping === 0 ? 'Offerte' : formatPrice(shipping)}</span></div>{subtotal < 100 && <p className="free-shipping-note">Plus que {formatPrice(100-subtotal)} pour la livraison offerte.</p>}<div className="summary-total"><strong>Total estimé</strong><strong>{formatPrice(total)}</strong></div><small>Taxes incluses. Livraison calculée à l’étape suivante.</small><button className="button button-primary checkout-button" onClick={() => navigate('/commande')}>Passer la commande <Icon name="arrow" size={17}/></button><div className="secure-note">Paiement simulé · Aucun paiement réel</div></aside></div></main>
}

function CheckoutPage({ cart, clearCart }) {
  const [order, setOrder] = useState(null)
  const cartProducts = cart.map((entry) => ({ ...products.find((product) => product.id === entry.id), quantity: entry.quantity })).filter((item) => item.id)
  const subtotal = cartProducts.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 6.9
  function submitOrder(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const confirmation = { name: `${form.get('firstName')} ${form.get('lastName')}`, email: form.get('email'), number: `MD-${Math.floor(100000 + Math.random() * 900000)}`, total: subtotal + shipping }
    setOrder(confirmation)
    clearCart()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  if (order) return <main className="page-width inner-page"><div className="confirmation"><div className="confirmation-check"><Icon name="check" size={30}/></div><span className="eyebrow">COMMANDE CONFIRMÉE</span><h1>Merci {order.name.split(' ')[0]}, votre intérieur va bientôt s’embellir.</h1><p>Une confirmation simulée a été préparée pour <strong>{order.email}</strong>.</p><div className="confirmation-card"><div><span>Numéro de commande</span><strong>{order.number}</strong></div><div><span>Total</span><strong>{formatPrice(order.total)}</strong></div><small>Cette commande est une démonstration front-end. Aucun paiement n’a été effectué.</small></div><Link className="button button-primary" to="/catalogue">Retourner à la boutique <Icon name="arrow" size={16}/></Link></div></main>
  if (!cartProducts.length) return <main className="page-width inner-page"><div className="empty-cart checkout-empty"><span className="eyebrow">COMMANDE</span><h1>Ajoutez d’abord un objet à votre panier.</h1><p>Vous pourrez ensuite renseigner vos informations de livraison.</p><Link className="button button-primary" to="/catalogue">Voir le catalogue <Icon name="arrow" size={16}/></Link></div></main>
  return <main className="page-width inner-page"><div className="breadcrumbs"><Link to="/">Accueil</Link><span>/</span><Link to="/panier">Panier</Link><span>/</span><span>Commande</span></div><div className="checkout-heading"><span className="eyebrow">DERNIÈRE ÉTAPE</span><h1>Finaliser la commande</h1><div className="checkout-steps"><span className="step-done">01 Panier <Icon name="check" size={13}/></span><i/><span className="step-active">02 Livraison</span><i/><span>03 Confirmation</span></div></div><form className="checkout-layout" onSubmit={submitOrder}><section className="checkout-form"><div className="form-section"><span className="form-number">01</span><div className="form-section-content"><h2>Vos coordonnées</h2><p>Pour vous tenir informé(e) de votre commande.</p><div className="form-grid"><label>Prénom<input required name="firstName" autoComplete="given-name" placeholder="Ex. Camille"/></label><label>Nom<input required name="lastName" autoComplete="family-name" placeholder="Ex. Martin"/></label><label className="full-field">Adresse e-mail<input required type="email" name="email" autoComplete="email" placeholder="camille@exemple.fr"/></label><label className="full-field">Adresse de livraison<input required name="address" autoComplete="street-address" placeholder="Numéro et nom de rue"/></label><label>Ville<input required name="city" autoComplete="address-level2" placeholder="Votre ville"/></label><label>Code postal<input required name="postal" autoComplete="postal-code" inputMode="numeric" placeholder="00000" pattern="[0-9]{5}" title="Saisissez un code postal à 5 chiffres"/></label></div></div></div><div className="form-section"><span className="form-number">02</span><div className="form-section-content"><h2>Mode de livraison</h2><label className="delivery-option"><input type="radio" name="delivery" defaultChecked/><span><strong>Livraison standard</strong><small>À domicile · 3 à 5 jours ouvrés</small></span><b>{shipping === 0 ? 'Offerte' : formatPrice(shipping)}</b></label></div></div><div className="form-section"><span className="form-number">03</span><div className="form-section-content"><h2>Paiement</h2><div className="demo-payment"><Icon name="check" size={17}/><span><strong>Paiement simulé pour le prototype</strong><small>Aucune donnée bancaire ne sera demandée.</small></span></div></div></div></section><aside className="order-summary checkout-summary"><h2>Votre commande</h2>{cartProducts.map((item) => <div className="summary-product" key={item.id}><ProductArt product={item}/><span>{item.name}<small>Qté : {item.quantity}</small></span><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}<div><span>Sous-total</span><span>{formatPrice(subtotal)}</span></div><div><span>Livraison</span><span>{shipping === 0 ? 'Offerte' : formatPrice(shipping)}</span></div><div className="summary-total"><strong>Total</strong><strong>{formatPrice(subtotal + shipping)}</strong></div><button className="button button-primary checkout-button" type="submit">Confirmer la commande <Icon name="arrow" size={17}/></button><small className="checkout-legal">En confirmant, vous simulez une commande de démonstration.</small></aside></form></main>
}

function NotFoundPage() { return <main className="page-width inner-page not-found"><span className="eyebrow">PAGE INTROUVABLE</span><h1>On ne trouve pas cet objet.</h1><Link className="button button-primary" to="/catalogue">Retour au catalogue <Icon name="arrow" size={16}/></Link></main> }

function AppShell() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('maison-cart') || '[]') } catch { return [] }
  })
  useEffect(() => localStorage.setItem('maison-cart', JSON.stringify(cart)), [cart])
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  function addToCart(id, quantity = 1) { setCart((current) => { const found = current.find((item) => item.id === id); return found ? current.map((item) => item.id === id ? { ...item, quantity: item.quantity + quantity } : item) : [...current, { id, quantity }] }) }
  function updateQuantity(id, quantity) { if (quantity < 1) return; setCart((current) => current.map((item) => item.id === id ? { ...item, quantity } : item)) }
  function removeItem(id) { setCart((current) => current.filter((item) => item.id !== id)) }
  return <div className="app-shell"><Header cartCount={cartCount}/><Routes><Route path="/" element={<HomePage onAdd={addToCart}/>}/><Route path="/catalogue" element={<CatalogPage onAdd={addToCart}/>}/><Route path="/produit/:id" element={<ProductPage onAdd={addToCart}/>}/><Route path="/panier" element={<CartPage cart={cart} updateQuantity={updateQuantity} removeItem={removeItem} onAdd={addToCart}/>}/><Route path="/commande" element={<CheckoutPage cart={cart} clearCart={() => setCart([])}/>}/><Route path="*" element={<NotFoundPage/>}/></Routes><Footer/></div>
}

export default function App() { return <BrowserRouter><AppShell/></BrowserRouter> }
