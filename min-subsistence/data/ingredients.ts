interface Ingredient {
  id: number;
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
    id: 1097347403470,
    name: "乾燥パスタ（業務スーパー）",
    price: 120 / 5,
    energy: 346,
    protein: 12.0,
    lipid: 1.8,
    carbohydrates: 72.0,
    saltEquivalent: 0.0,
  },
  {
    id: 2348969439,
    name: "中力小麦粉",
    price: 160 / 100,
    energy: 99999,
    protein: 12.0,
    lipid: 1.8,
    carbohydrates: 72.0,
    saltEquivalent: 0.0,
  },
];
