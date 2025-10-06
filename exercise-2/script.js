"use strict";

document.querySelector("button").addEventListener("click", () => {
  const p = document.getElementById("output");
  const errors = [];

  // テキスト入力のバリデーション
  const text = document.getElementById("textInput");
  if (text.value.length <= 3) {
    errors.push("4文字以上入力してください");
  }

  // ラジオボタンのバリデーション
  const radio = document.getElementsByName("gender");
  let radioSelected = false;

  for (const btn of radio) {
    if (btn.checked) {
      radioSelected = true;
      break;
    }
  }

  if (!radioSelected) {
    errors.push("ラジオボタンを1つ選んでください");
  }

  // チェックボックスのバリデーション
  const checkbox = document.getElementsByName("language");
  const selectedValues = [];

  for (const box of checkbox) {
    if (box.checked) {
      selectedValues.push(box.value);
    }
  }

  if (selectedValues.length === 0) {
    errors.push("チェックボックスを1つ以上選択してください");
  }

  // 検証結果の表示
  console.log("検証完了、ログを表示します");

  if (errors.length > 0) {
    // エラーがある場合
    p.className = "error";
    p.textContent = "エラー: " + errors.join(", ");
    console.log(`${errors.length}個のエラーがあります`);
  } else {
    // エラーがない場合
    p.className = "";
    p.textContent = "すべての検証に成功しました！";
  }
});
