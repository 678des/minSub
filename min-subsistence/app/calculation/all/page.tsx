"use client";

//1:実際の入力欄の食材リストはdata.tsから表示するだけ。
import { ingredients } from "@/data/ingredients";

//2:入力から受けとって、usestateで保存
//3:そのusestateの中身をすべて計算した結果を、さらに表示する
import { useEffect, useState } from "react";
import Calculation from "../page";

//TODO 食材のIDと一か月に食べる量をinputで受け取り、tsで計算する
interface Nutrition {
  id: number;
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
interface Intake {
  id: number;
  gram: number;
}

export default function Overall() {
  const [sumPrice, setSumPrice] = useState<number>(0);
  const [sumNut, setSumNut] = useState<Nutrition[]>();
  const [intake, setIntake] = useState<{ [id: number]: Intake }>([]);
  //ここはcalculate.tsで計算するが一時的にここに
  function caluclate() {
    let tempPrice = 0;
    Object.values(intake).map(({ id, gram }) => {
      //ここでIdを参照してgram計算
      const ingr = ingredients.find((t) => t.id == id);
      tempPrice += (ingr?.price || 10 * 18) * (gram / 100);
    });
    setSumPrice(tempPrice);
  }
  console.log(intake);
  return (
    <div>
      <div>
        {ingredients.map((element, index) => (
          <div key={index}>
            <input type="checkbox" />
            <label>{element.name}</label>
            <input
              type="number"
              placeholder="g"
              onChange={(e) => {
                const gram = parseFloat(e.target.value) || 0;
                const id = element.id;
                const price = element.price;
                const setData = {
                  id: id,
                  gram: gram,
                };
                setIntake((prev) => ({ ...prev, [id]: setData }));
              }}
            />
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          caluclate();
        }}
      >
        けいさん
      </button>

      <h1>一か月の合計金額</h1>
      <p>{sumPrice}</p>
    </div>
  );
}
