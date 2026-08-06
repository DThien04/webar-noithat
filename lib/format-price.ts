export function formatPrice(price?: number): string {
  return price ? `${price.toLocaleString("vi-VN")} đ` : "Liên hệ để biết giá";
}
