const productCategories = ["Electronics", "Cars", "Cloths"];

const products = new Map<string, string[]>([
  ["Electronics", ["Phones", "Television", "Fridge", "Laptops"]],
  ["Cars", ["Sedan", "Sport Cars", "SUV's"]],
  ["Cloths", ["Casual", "Suits", "Coats", "Sport"]],
]);

const brands = new Map<string, string[]>([
  ["Phones", ["Samsung", "Iphone's", "Techno", "Itel"]],
  ["Television", ["Lg", "Samsung", "Tlc", "Itel", "Panasonic"]],
  ["Fridge", ["Lg", "HierThermacool"]],
  ["Laptops", ["Mac", "Samsung", "Hp", "Lenovo"]],
]);

type Item = {
  name: string;
  price: number;
};

const item = new Map<string, Item[]>([
  [
    "Samsung",
    [
      {
        name: "s23 Utral",
        price: 4000,
      },
      {
        name: "s24 Utral",
        price: 5000,
      },
      {
        name: "s21 Utral",
        price: 2000,
      },
      {
        name: "s20 Utral",
        price: 2000,
      },
      {
        name: "A20 ",
        price: 500,
      },
    ],
  ],
  [
    "Iphone's",
    [
      {
        name: "Iphone 18",
        price: 4000,
      },
      {
        name: "Iphone 17",
        price: 5000,
      },
      {
        name: "IIphone 16",
        price: 2000,
      },
      {
        name: "Iphone 15",
        price: 2000,
      },
      {
        name: "IphoneX",
        price: 500,
      },
    ],
  ],
]);

export const getProductCategories = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return productCategories;
};

export const getProduct = async (val: string) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return products.get(val);
};

export const getBrand = async (val: string) => {
  await new Promise((resolve) => setTimeout(resolve, 4000));
  return brands.get(val);
};

export const getItem = async (val: string) => {
  await new Promise((resolve) => setTimeout(resolve, 4000));
  return item.get(val);
};

type Role = "Admin" | "Client";

type User = {
  userName: string;
  email: string;
  role: Role;
};
const users = new Array<User>(
  { userName: "james", email: "james@gmail.com", role: "Admin" },
  { userName: "Ana", email: "Ana@gmail.com", role: "Client" },
);

export function loginUser(userName: string, email: string): User | null {
  const user = users.filter((e) => e.email == email && e.userName == userName);
  if (user.length == 0) return null;
  const usr = user.at(0);
  if (!usr) return null;
  return usr;
}
