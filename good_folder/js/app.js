const products = [
  { id: 1, title: "pen", price: 12 },
  { id: 2, title: "pencil", price: 6 },
  { id: 3, title: "milk", price: 30 },
  { id: 4, title: "head phone", price: 200 },
  { id: 5, title: "water", price: 8 },
  { id: 6, title: "soft drink", price: 45 },
];

const baskte = [
  { id: 3, title: "milk", price: 30 },
  { id: 5, title: "water", price: 8 },
  { id: 4, title: "head phone", price: 200 },
];

const userChoice = +prompt(
  "لطفا یکی را انتخاب منید" +
    "\n1. حذف محصول از سبد" +
    "\n2. اضافه کردن محصول جدید به سبد"
);

if (userChoice === 1 || userChoice === 2) {
  if (userChoice === 1) {
    //!Remove from Baskete
    const usreProductTitle = prompt("نام محصول مورد نظر برای حذف را بنویس");

    if (usreProductTitle.trim().length === 0) {
      alert("اسم محصول وارد شده صحیح نمی باشد");
    } else {
      const productIndex = baskte.findIndex(function (product) {
        return product.title === usreProductTitle;
      });
      if (productIndex === -1) {
        alert("همچین محصولی در سبد یافت نشد");
      } else {
        baskte.splice(productIndex, 1);
        alert("محصول مورد نظر با موفشیت حذف شد");
        console.log("basket -> ", baskte);
      }
    }
  } else {
    //! Add Product To Basket
    const usreProductTitle = prompt("لطفا اسم محصول جدید را وارد نماید ");
    if (usreProductTitle.trim().length === 0) {
      alert("اسم محصول وارد شده صحیح نمی باشد");
    } else {
      const mainproduct = products.find(function (product) {
        return product.title === usreProductTitle;
      });
      if (mainproduct === undefined) {
        alert("محصول مورد نظر یافت نشد");
      } else {
        let usernewproduct = {
          id: baskte.length + 1,
          title: mainproduct.title,
          price: mainproduct.price,
        };
        baskte.push(usernewproduct);
        console.log("Final Basket -> ", baskte);
      }
    }
  }
} else {
  alert("اطلاعات وارد شده صحیح نمی باشد");
}
