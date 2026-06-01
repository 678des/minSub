"use client";

//1:実際の入力欄の食材リストはdata.tsから表示するだけ。
import { ingredients } from "@/data/ingredients";

//2:入力から受けとって、usestateで保存
//3:そのusestateの中身をすべて計算した結果を、さらに表示する
import { useEffect, useState } from "react";

import { myCalculate } from "@/mylib/calculation";

export default function Overall() {
  //ここはcalculate.tsで計算するが一時的にここに
  const [newprice, setnewprice] = useState<number>(0);
  const [intakeNuList, setIntakeNuList] = useState<
    {
      id: string;
      name: string;
      unit: string;
      min: number;
      max: number;
      intake: number;
    }[]
  >([]);
  const ingrSpaceStyle = "flex gap-50 background-gray-500 p-4  m-4";
  const selectIngrNameStyle = "font-bold text-black-600";
  const initIngrNameStyle = "font-bold text-gray-300";

  const priceSpaceStyle = "flex m-4 p-4 gap-30";
  const priceStyle = "text-2xl text-red-500";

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
                    const { nutInfo, sumPrice } = myCalculate(setData);
                    setIntakeNuList(nutInfo);
                    setnewprice(sumPrice);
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
        <h2>合計金額</h2>
        <p className={priceStyle}>{newprice}</p>
      </div>

      <div className="border-b-1 border-gray-300" />

      <div className="grid grid-cols-2 gap-x-20 max-w-2xl mx-auto">
        {Object.values(intakeNuList).map((item, index) => (
          <div
            key={index}
            className="flex justify-between border-b border-gray-100 pb-1"
          >
            <p className="text-gray-600 text-sm">{item.name}</p>
            <p
              className={
                "" +
                (() => {
                  const unit = item.unit;
                  let rate = unit == "mg" ? 10 ** 3 : 1;
                  rate = unit == "μg" ? 10 ** 6 : rate;
                  const max = item.max;
                  const min = item.min;
                  const intake = item.intake;
                  const val = intake * rate || 0;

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
              {item.intake}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
