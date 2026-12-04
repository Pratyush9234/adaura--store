export function computeAuthoritativeOrder(
  items,
  promoCode,
  products,
  storeConfig,
  deliveryMethod = "courier"
) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Cart items are required.");
  }

  let subtotal = 0;
  for (const item of items) {
    const product = products.find((p) => p.id === item.id);
    const sizeObj = product?.sizes?.find((s) => s.label === item.sizeLabel);
    const qty = Number(item.qty);
    if (!product || !sizeObj || !Number.isInteger(qty) || qty < 1) {
      throw new Error("Invalid product or quantity in cart.");
    }
    subtotal += sizeObj.price * qty;
  }

  const cleanPromo = String(promoCode || "").trim().toUpperCase();
  const promo = storeConfig.promoCodes[cleanPromo];
  const discount = promo ? Math.round(subtotal * promo.discountRate) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const isPickup = deliveryMethod === "pickup";
  const shippingFee =
    isPickup || afterDiscount >= storeConfig.freeShippingThreshold
      ? 0
      : storeConfig.standardShippingFee;
  const totalInr = afterDiscount + shippingFee;

  return { subtotal, discount, shippingFee, totalInr };
}
