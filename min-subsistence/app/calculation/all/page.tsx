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
  { id: "energy", name: "エネルギー", unit: "kcal", min: 2600, max: 2800 },
  { id: "protein", name: "タンパク質", unit: "g", min: 65, max: 195 },
  { id: "lipid", name: "脂質", unit: "g", min: 57.8, max: 173.4 },
  { id: "fattyAcids", name: "飽和脂肪酸", unit: "g", min: 7, max: 20.2 },
  { id: "cholesterol", name: "コレステロール", unit: "mg", min: 1, max: 200 },
  { id: "carbohydrates", name: "炭水化物", unit: "g", min: 325, max: 975 },
  { id: "dietaryFiber", name: "食物繊維", unit: "g", min: 23, max: 115 },
  { id: "vitaminA", name: "ビタミンA", unit: "μgRAE", min: 900, max: 2700 },
  { id: "vitaminD", name: "ビタミンD", unit: "μg", min: 11.0, max: 100 },
  { id: "vitaminE", name: "ビタミンE", unit: "mg", min: 7.0, max: 900 },
  { id: "vitaminK", name: "ビタミンK", unit: "μg", min: 150, max: 750 },
  { id: "vitaminB1", name: "ビタミンB1", unit: "mg", min: 1.4, max: 50 },
  { id: "vitaminB2", name: "ビタミンB2", unit: "mg", min: 1.6, max: 50 },
  { id: "niacin", name: "ナイアシン", unit: "mgNE", min: 15, max: 350 },
  { id: "vitaminB6", name: "ビタミンB6", unit: "mg", min: 1.5, max: 55 },
  { id: "vitaminB12", name: "ビタミンB12", unit: "μg", min: 2.4, max: 1000 },
  { id: "folicAcid", name: "葉酸", unit: "μg", min: 240, max: 1000 },
  { id: "pantothenicAcid", name: "パントテン酸", unit: "mg", min: 5, max: 250 },
  { id: "biotin", name: "ビオチン", unit: "μg", min: 50, max: 2500 },
  { id: "vitaminC", name: "ビタミンC", unit: "mg", min: 100, max: 2000 },
  { id: "Na", name: "ナトリウム", unit: "mg", min: 2870, max: 5740 },
  { id: "K", name: "カリウム", unit: "mg", min: 3000, max: 9000 },
  { id: "Ca", name: "カルシウム", unit: "mg", min: 800, max: 2500 },
  { id: "Mg", name: "マグネシウム", unit: "mg", min: 340, max: 1000 },
  { id: "P", name: "リン", unit: "mg", min: 1000, max: 3000 },
  { id: "Fe", name: "鉄", unit: "mg", min: 7.5, max: 40 },
  { id: "Zn", name: "亜鉛", unit: "mg", min: 12, max: 40 },
  { id: "Cu", name: "銅", unit: "mg", min: 0.9, max: 7 },
  { id: "Mn", name: "マンガン", unit: "mg", min: 4.0, max: 11 },
  { id: "I", name: "ヨウ素", unit: "μg", min: 130, max: 3000 },
  { id: "Se", name: "セレン", unit: "μg", min: 30, max: 420 },
  { id: "Cr", name: "クロム", unit: "μg", min: 10, max: 500 },
  { id: "Mo", name: "モリブデン", unit: "μg", min: 30, max: 600 },
  { id: "saltEquivalent", name: "食塩相当量", unit: "g", min: 1, max: 7.3 },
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
    // NUTRIENT_KEYS.forEach((k) => {
    //   nut[k.id as keyof Nutrition] = 0;
    // });

    Object.values(intake).map(({ id, gram }) => {
      //値段計算
      gram = gram > 0.11 ? gram : 0;
      const ingr = ingredients.find((t) => t.id == id);
      //値段 = その商品の100gあたりの値段 * (1gあたり)
      tempPrice += (ingr?.price || 0) * (gram / 100);

      //栄養素の計算
      //console.log("食材は", ingr);
      NUTRIENT_KEYS.forEach((k) => {
        const nutrientKey = k.id as keyof Nutrition;
        //以前の合計(ない場合は0) + 摂取量 * 1gあたりに含まれる量
        //console.log(nutrientKey, " = ", ingr?.[nutrientKey] ?? 0);
        nut[nutrientKey] =
          (nut[nutrientKey] ?? 0) + gram * ((ingr?.[nutrientKey] ?? 0) / 100);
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
                <td className={tableBoderStyle}>{NUTRIENT_KEYS[index].name}</td>
                <td
                  className={
                    tableBoderStyle +
                    " " +
                    (() => {
                      const min = NUTRIENT_KEYS[index].min || 0;
                      const max = NUTRIENT_KEYS[index].max;
                      const unit = NUTRIENT_KEYS[index].unit;
                      let rate = unit == "mg" ? 10 ** 3 : 1;
                      rate = unit == "μg" ? 10 ** 6 : rate;
                      const val = Number(item) * rate || 0;
                      console.log(
                        NUTRIENT_KEYS[index].name,
                        NUTRIENT_KEYS[index].min,
                      );
                      if (val < min) {
                        return "bg-blue-200";
                      } else if (val > max) {
                        return "bg-red-200";
                      } else {
                        return "";
                      }
                    })()
                  }
                >
                  {Number(item).toFixed(2)}
                </td>
                <td className="text-gray-200">
                  {NUTRIENT_KEYS[index].min}～{NUTRIENT_KEYS[index].max}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
