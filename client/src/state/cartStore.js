function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const KEY = "mern_shop_cart_v1";

export function getCart() {
  return readJson(KEY, []);
}

export function setCart(items) {
  writeJson(KEY, items);
}

export function addToCart(product, quantity) {
  const cart = getCart();
  const idx = cart.findIndex((x) => x.productId === product._id);
  if (idx >= 0) {
    cart[idx].quantity += quantity;
  } else {
    cart.push({
      productId: product._id,
      title: product.title,
      price: product.price,
      quantity,
    });
  }
  setCart(cart);
  return cart;
}

export function removeFromCart(productId) {
  const cart = getCart().filter((x) => x.productId !== productId);
  setCart(cart);
  return cart;
}

export function clearCart() {
  setCart([]);
}

