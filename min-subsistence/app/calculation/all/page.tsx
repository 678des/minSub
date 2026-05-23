"use client";

//1:実際の入力欄の食材リストはdata.tsから表示するだけ。
import { ingredients } from "@/data/ingredients";

//2:入力から受けとって、usestateで保存
//3:そのusestateの中身をすべて計算した結果を、さらに表示する
import { useEffect, useState } from "react";

//TODO 食材のIDと一か月に食べる量をinputで受け取り、tsで計算する
interface Nutrition {
  //34種類
  energy?: number;
  //タンパク質
  protein?: number;
  //脂質
  lipid?: number;
  fattyAcids?: number;
  cholesterol?: number;
  //炭水化物
  carbohydrates?: number;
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
  saltEquivalent?: number;
}
interface Intake {
  id: number;
  gram: number;
}

const NUTRIENT_KEYS = [
  "energy",
  "protein",
  "lipid",
  "fattyAcids",
  "cholesterol",
  "carbohydrates",
  "dietaryFiber",
  "energyBalance",
  "vitaminA",
  "vitaminD",
  "vitaminE",
  "vitaminK",
  "vitaminB1",
  "vitaminB2",
  "niacin",
  "vitaminB6",
  "vitaminB12",
  "folicAcid",
  "pantothenicAcid",
  "biotin",
  "vitaminC",
  "Na",
  "K",
  "Ca",
  "Mg",
  "P",
  "Fe",
  "Zn",
  "Cu",
  "Mn",
  "I",
  "Se",
  "Cr",
  "Mo",
  "saltEquivalent",
];

export default function Overall() {
  const [sumPrice, setSumPrice] = useState<number>(0);
  const [sumNut, setSumNut] = useState<Nutrition>({});
  const [intake, setIntake] = useState<{ [id: number]: Intake }>([]);
  //ここはcalculate.tsで計算するが一時的にここに

  useEffect(() => {
    caluclate();
  }, [intake]);

  function caluclate() {
    let tempPrice = 0;

    let nut: Nutrition = {} as Nutrition;
    NUTRIENT_KEYS.forEach((k) => {
      nut[k as keyof Nutrition] = 0;
    });

    Object.values(intake).map(({ id, gram }) => {
      //値段計算
      gram = gram > 0.11 ? gram : 0;
      const ingr = ingredients.find((t) => t.id == id);
      const rate = gram / (ingr?.volume || 1);
      tempPrice += (ingr?.price || 0) * rate;

      //栄養素の計算
      NUTRIENT_KEYS.forEach((k) => {
        const nutrientKey = k as keyof Nutrition;
        const current = nut[nutrientKey] ?? 0;
        nut[nutrientKey] = current + (ingr?.[nutrientKey] ?? 0) * rate;
      });
    });

    setSumPrice(tempPrice);
    setSumNut(nut);
  }

  const ingrSpaceStyle = "flex gap-50 background-gray-500 p-4  m-4";
  const selectIngrNameStyle = "font-bold text-black-600";
  const initIngrNameStyle = "font-bold text-gray-300";

  const priceSpaceStyle = "flex m-4 p-4 gap-30";
  const priceStyle = "text-2xl text-red-500";

  const tableBoderStyle = "border border-gray-300";
  return (
    <div className="flex flex-col flex-wrap">
      <div className={ingrSpaceStyle}>
        <h2>使う食材</h2>
        <div className="flex flex-col gap-2">
          {ingredients.map((element, index) => (
            <div
              key={index}
              className="flex justify-between max-w-md  py-2 border-b border-gray-200"
            >
              {/*TODO　もしgramが入力されてなかったら、透明にするように*/}
              <div>
                <label
                  className={
                    element.isSelected ? selectIngrNameStyle : initIngrNameStyle
                  }
                >
                  {element.name}
                </label>
              </div>
              <div className="flex gap-2">
                <input
                  className="text-right"
                  type="number"
                  onChange={(e) => {
                    let gram = parseFloat(e.target.value) || 0;
                    gram = gram > 0 ? gram : 0;
                    element.isSelected = gram > 0;

                    const id = element.id;
                    const setData = {
                      id: id,
                      gram: gram,
                    };
                    setIntake((prev) => ({ ...prev, [id]: setData }));
                  }}
                />
                <p>g</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-b-1 border-gray-300" />
      <div className={priceSpaceStyle}>
        <h2>一か月の合計金額</h2>
        <p className={priceStyle}>{sumPrice}</p>
      </div>

      <div className="border-b-1 border-gray-300" />

      <div className="flex  m-4 shadow-md p-4 gap-30">
        <h2>摂取する栄養素</h2>

        <table className={`table-auto md:table-fixed border-separate`}>
          <thead>
            <tr>
              <th className={tableBoderStyle}>栄養素</th>
              <th className={tableBoderStyle}>量</th>
            </tr>
          </thead>
          <tbody className="">
            {Object.values(sumNut).map((item, index) => (
              <tr key={index}>
                <td className={tableBoderStyle}>{NUTRIENT_KEYS[index]}</td>
                <td
                  className={
                    item == 0
                      ? tableBoderStyle + " bg-red-200"
                      : tableBoderStyle + " bg-green-100"
                  }
                >
                  {item}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
