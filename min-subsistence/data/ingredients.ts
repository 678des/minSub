interface Ingredient {
  id: number;
  isSelected: boolean;
  name: string;
  price: number;
  volume: number;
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
    id: 0,
    name: "なし",
    price: 0,
    volume: 0,
    energy: 0,
    protein: 0,
    lipid: 0,
    carbohydrates: 0,
    saltEquivalent: 0,
    isSelected: false,
  },
  {
    id: 1,
    name: "乾燥パスタ（業務スーパー）",
    price: 120,
    volume: 500,
    energy: 346,
    protein: 12.0,
    lipid: 1.8,
    carbohydrates: 72.0,
    saltEquivalent: 0.0,
    isSelected: false,
  },
  {
    id: 2,
    name: "中力小麦粉",

    price: 160,
    volume: 1000,
    energy: 99999,
    protein: 9999.0,
    lipid: 1.8,
    carbohydrates: 72.0,
    saltEquivalent: 0.0,
    isSelected: false,
  },
];
