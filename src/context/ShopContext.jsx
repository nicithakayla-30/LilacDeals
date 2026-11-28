import { createContext, useContext, useEffect, useState } from 'react'
const ShopContext = createContext(null)
export function ShopProvider({children}) {
  const [cart,setCart] = useState(() => JSON.parse(localStorage.getItem('ld-cart') || '[]'))
  const [wishlist,setWishlist] = useState(() => JSON.parse(localStorage.getItem('ld-wishlist') || '[]'))
  useEffect(()=>localStorage.setItem('ld-cart',JSON.stringify(cart)),[cart])
  useEffect(()=>localStorage.setItem('ld-wishlist',JSON.stringify(wishlist)),[wishlist])
  const addToCart = (product) => setCart(old => {
    const found = old.find(x=>x.id===product.id)
    return found ? old.map(x=>x.id===product.id?{...x,qty:x.qty+1}:x) : [...old,{...product,qty:1}]
  })
  const changeQty = (id,delta) => setCart(old=>old.map(x=>x.id===id?{...x,qty:Math.max(1,x.qty+delta)}:x))
  const removeCart = id => setCart(old=>old.filter(x=>x.id!==id))
  const toggleWish = id => setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
  return <ShopContext.Provider value={{cart,wishlist,addToCart,changeQty,removeCart,toggleWish}}>{children}</ShopContext.Provider>
}
export const useShop = () => useContext(ShopContext)
