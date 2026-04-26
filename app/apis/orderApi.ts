export const getOrders = async () => {
  const res = fetch("https://fakestoreapi.com/products");
  const data = (await res).json();
  return data;
};
