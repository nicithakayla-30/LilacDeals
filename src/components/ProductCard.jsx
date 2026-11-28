import { Heart, ShoppingBag } from 'lucide-react'
import { useShop } from '../context/ShopContext'
export default function ProductCard({product,onOpen}){
 const {addToCart,wishlist,toggleWish}=useShop()
 const wished=wishlist.includes(product.id)
 return <article className="product-card"><button className={`wish ${wished?'active':''}`} onClick={()=>toggleWish(product.id)} aria-label="Wishlist"><Heart size={18} fill={wished?'currentColor':'none'}/></button>
 <button className="product-image" onClick={()=>onOpen(product)}><img src={product.image} alt={product.name} loading="lazy"/>{product.tag&&<span className="tag">{product.tag}</span>}</button>
 <div className="product-info"><small>{product.category} · {product.color}</small><h3>{product.name}</h3><div className="price">{`Rp${product.price.toLocaleString('id-ID')}`} {product.oldPrice&&<del>Rp{product.oldPrice.toLocaleString('id-ID')}</del>}</div>
 <button className="add-btn" onClick={()=>addToCart(product)}><ShoppingBag size={15}/> Add to bag</button></div></article>
}