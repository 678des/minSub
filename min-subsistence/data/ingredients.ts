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
    price: 120 / 5, // 100gあたりの値段
    energy: 346, // 元の値を維持
    protein: 12.0, // 元の値を維持
    lipid: 1.8, // 元の値を維持
    carbohydrates: 72.0, // 元の値を維持

    // 基本成分の補完（パスタは飽和脂肪酸や食物繊維が豊富です）
    fattyAcids: 0.39,
    dietaryFiber: 5.4,

    // ビタミン類
    vitaminA: 1,
    vitaminE: 0.3,
    vitaminB1: 0.19,
    vitaminB2: 0.06,
    niacin: 4.9, // NE（ナイアシン当量）
    vitaminB6: 0.11,
    folicAcid: 13,
    pantothenicAcid: 0.65,
    biotin: 4.0,

    // ミネラル類
    Na: 0.001, // 1mgをグラム（g）換算
    K: 200,
    Ca: 18,
    Mg: 55,
    P: 130,
    Fe: 1.4,
    Zn: 1.5,
    Cu: 0.28,
    Mn: 0.82,
    Se: 63,
    Cr: 1,
    Mo: 53,

    // その他
    saltEquivalent: 0.0, // 元の値を維持（真水で茹でるため0）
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
    price: 200 * 2, // 100gあたりの値段
    energy: 69 * 2, // 元の値を維持 (138 kcal)
    protein: 9 * 2, // 元の値を維持 (18.0 g)
    lipid: 2 * 2, // 元の値を維持 (4.0 g)
    carbohydrates: 20.9 * 2, // 元の値を維持 (41.8 g)

    // 基本成分の補完（わかめは食物繊維の塊です）
    fattyAcids: 0.58,
    dietaryFiber: 35.6,

    // ビタミン類
    vitaminA: 340, // RAE換算
    vitaminE: 1.0,
    vitaminK: 1200, // 藻類の中でもトップクラスに豊富
    vitaminB1: 0.3,
    vitaminB2: 0.84,
    niacin: 8.0, // NE換算
    vitaminB6: 0.17,
    folicAcid: 440,
    pantothenicAcid: 1.14,
    biotin: 11.2,
    vitaminC: 15,

    // ミネラル類（元のsaltEquivalentのバランスに合わせてNaを算出）
    Na: 9.68, // saltEquivalent(24.2g) から逆算した正確なNa量(g)
    K: 5200,
    Ca: 780,
    Mg: 410,
    P: 290,
    Fe: 6.1,
    Zn: 3.1,
    Cu: 0.17,
    Mn: 0.55,
    I: 110000, // 以前話題に出たヨウ素（μg）
    Se: 4,
    Cr: 12,
    Mo: 14,

    // その他
    saltEquivalent: 12.1 * 2, // 元の値を維持 (24.2 g)
  },
  {
    id: 4,
    name: "緑豆もやし(1袋200g)",
    price: 30 / 2, // 100gあたりの値段
    energy: 14, // 元の値を維持
    protein: 1.4, // 元の値を維持
    lipid: 0.1, // 元の値を維持
    carbohydrates: 2.8, // 元の値を維持

    // 不足していた基本成分
    dietaryFiber: 1.3,

    // ビタミン類
    vitaminE: 0.1,
    vitaminK: 4,
    vitaminB1: 0.04,
    vitaminB2: 0.05,
    niacin: 0.9, // NE換算値
    vitaminB6: 0.05,
    folicAcid: 41,
    pantothenicAcid: 0.35,
    vitaminC: 10,

    // ミネラル類
    Na: 0.004, // 元の値を維持（単位: g）
    K: 69,
    Ca: 11,
    Mg: 9,
    P: 29,
    Fe: 0.2,
    Zn: 0.2,
    Cu: 0.04,
    Mn: 0.07,
    Se: 1,
    Mo: 10,

    // その他
    saltEquivalent: 0.01, // 元の値を維持
  },
  {
    id: 5, // IDは必要に応じて変更してください
    name: "卵(1パック10個約500g)",
    price: 330 / 5, // 100gあたりの値段
    energy: 142,
    protein: 12.2,
    lipid: 10.2,
    fattyAcids: 2.94,
    cholesterol: 420,
    carbohydrates: 0.3,

    // ビタミン類
    vitaminA: 210,
    vitaminD: 3.8,
    vitaminE: 1.0,
    vitaminK: 13,
    vitaminB1: 0.06,
    vitaminB2: 0.36,
    niacin: 3.4,
    vitaminB6: 0.07,
    vitaminB12: 1.1,
    folicAcid: 43,
    pantothenicAcid: 1.41,
    biotin: 24.3,

    // ミネラル類
    Na: 140,
    K: 130,
    Ca: 47,
    Mg: 11,
    P: 170,
    Fe: 1.5,
    Zn: 1.3,
    Cu: 0.06,
    Mn: 0.02,
    I: 20,
    Se: 24,
    Cr: 1,
    Mo: 4,

    // その他
    saltEquivalent: 0.4,
  },
  {
    id: 6, // IDは必要に応じて調整してください
    name: "小粒納豆(3パック約120g)",
    price: 100 / 1.2, // 100gあたりの値段（3パック100円の場合）
    energy: 190,
    protein: 16.5,
    lipid: 10.0,
    fattyAcids: 1.45,
    carbohydrates: 12.1,
    dietaryFiber: 6.7,

    // ビタミン類
    vitaminE: 0.5,
    vitaminK: 600, // 納豆独自の非常に高い数値です
    vitaminB1: 0.07,
    vitaminB2: 0.56,
    niacin: 4.8, // NE換算
    vitaminB6: 0.24,
    folicAcid: 120,
    pantothenicAcid: 3.6,
    biotin: 18.2,

    // ミネラル類
    Na: 0.002, // 2mgをグラム（g）換算（タレなしの数値）
    K: 660,
    Ca: 90,
    Mg: 100,
    P: 190,
    Fe: 3.3,
    Zn: 1.9,
    Cu: 0.61,
    Mn: 2.54,
    Se: 1,
    Mo: 290,

    // その他
    saltEquivalent: 0.0, // タレをかけない状態ではほぼ0です
  },
  {
    id: 7, // IDは適宜調整してください
    name: "業務用味噌(1kg)",
    price: 300 / 10, // 100gあたりの値段（1kg300円の場合）
    energy: 181,
    protein: 11.2,
    lipid: 5.5,
    fattyAcids: 0.82,
    cholesterol: 0,
    carbohydrates: 19.0,
    dietaryFiber: 4.9,

    // ビタミン類
    vitaminE: 0.2,
    vitaminK: 12,
    vitaminB1: 0.05,
    vitaminB2: 0.09,
    niacin: 2.8, // NE換算
    vitaminB6: 0.15,
    folicAcid: 24,
    pantothenicAcid: 0.38,
    biotin: 4.8,

    // ミネラル類
    Na: 4.88, // 4880mgをグラム（g）換算
    K: 410,
    Ca: 70,
    Mg: 61,
    P: 160,
    Fe: 2.7,
    Zn: 1.1,
    Cu: 0.31,
    Mn: 1.05,
    Se: 2,
    Cr: 1,
    Mo: 100,

    // その他
    saltEquivalent: 12.4, // 100gあたり約12.4gの塩分
  },
];
