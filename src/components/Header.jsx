import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Heart, Sparkles } from 'lucide-react'
import { useShop } from '../context/ShopContext'
export default function Header(){
 const {cart,wishlist}=useShop()
 return <header className="header"><div className="topline">A little treat for your lovely everyday ✿ Free shipping min. Rp250.000</div>
 <div className="navwrap"><Link to="/" className="brand"><span className="brand-icon"><Sparkles size={18}/></span><span>Lilac<span>Deals</span></span></Link>
 <nav><NavLink to="/">Home</NavLink><a href="/lilacdeals/#shop">Shop</a><NavLink to="/wishlist">Wishlist</NavLink></nav>
 <div className="navicons"><Link aria-label="Wishlist" to="/wishlist"><Heart/><i>{wishlist.length}</i></Link><Link aria-label="Cart" to="/cart"><ShoppingBag/><i>{cart.reduce((s,x)=>s+x.qty,0)}</i></Link></div></div></header>
}