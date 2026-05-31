interface Ingredient {
  id: number;
  isSelected?: boolean;
  name: string;
  price: number;
  //34種類
  energy: number;
  //タンパク質
  protein: number;
  //脂質
  lipid: number;
  fattyAcids?: number;
  cholesterol?: number;
  //炭水化物
  carbohydrates: number;
  dietaryFiber?: number;

  energyBalance?: number;

  //ビタミン
  vitaminA?: number;
  vitaminD?: number;
  vitaminE?: number;
  vitaminK?: number;

  vitaminB1?: number;
  vitaminB2?: number;
  niacin?: number;
  vitaminB6?: number;
  vitaminB12?: number;

  folicAcid?: number;
  pantothenicAcid?: number;
  biotin?: number;
  vitaminC?: number;

  //ミネラル
  Na?: number;
  K?: number;
  Ca?: number;
  Mg?: number;
  P?: number;

  Fe?: number;
  Zn?: number;
  Cu?: number;
  Mn?: number;
  I?: number;
  Se?: number;
  Cr?: number;
  Mo?: number;

  //その他
  saltEquivalent: number;
}

export const ingredients: Ingredient[] = [
  {
    id: 1,
    name: "乾燥パスタ",
    price: 120 / 5,
    energy: 346,
    protein: 12.0,
    lipid: 1.8,
    carbohydrates: 72.0,
    saltEquivalent: 0.0,
  },
  {
    id: 2,
    name: "中力小麦粉",
    price: 160 / 10,
    energy: 352,
    protein: 10,
    lipid: 1.8,
    carbohydrates: 74,
    saltEquivalent: 0,
  },
  {
    id: 3,
    name: "乾燥わかめ",
    price: 200 * 2,
    energy: 69 * 2,
    protein: 9 * 2,
    lipid: 2 * 2,
    carbohydrates: 20.9 * 2,
    saltEquivalent: 12.1 * 2,
  },
  {
    id: 4,
    name: "緑豆もやし(1袋200g)",
    price: 30 / 2,
    energy: 14,
    protein: 1.4,
    lipid: 0.1,
    carbohydrates: 2.8,
    saltEquivalent: 0.01,
    Na: 0.004,
  },
];
