let root = document.getElementById("root");

let btn = document.createElement("button");
btn.textContent = "نمایش فرم";
btn.classList.add("btn");
root.insertAdjacentElement("beforeend", btn);

btn.addEventListener("click", function () {
  btn.remove();
  btn.disabled = true;

  let form = document.createElement("form");
  form.classList.add("user-form");

  let closeBtn = document.createElement("span");
  closeBtn.innerHTML = "&times;";
  closeBtn.classList.add("close");
  form.insertAdjacentElement("beforeend", closeBtn);

  let divFname = document.createElement("div");
  divFname.innerHTML = "<label>نام:</label><input type='text' id='fname'>";
  form.insertAdjacentElement("beforeend", divFname);

  let divLname = document.createElement("div");
  divLname.innerHTML =
    "<label>نام خانوادگی:</label><input type='text' id='lname'>";
  form.insertAdjacentElement("beforeend", divLname);

  let divDegree = document.createElement("div");
  divDegree.innerHTML = `
        <label>مدرک تحصیلی:</label>
        <select id='degree'>
          <option value='دیپلم'>دیپلم</option>
          <option value='کارشناسی'>کارشناسی</option>
          <option value='کارشناسی ارشد'>کارشناسی ارشد</option>
          <option value='دکتری'>دکتری</option>
        </select>`;
  form.insertAdjacentElement("beforeend", divDegree);

  let divHours = document.createElement("div");
  divHours.innerHTML =
    "<label>ساعت کاری:</label><input type='number' id='hours'>";
  form.insertAdjacentElement("beforeend", divHours);

  let divTax = document.createElement("div");
  divTax.innerHTML = "<label>مالیات (%):</label><input type='number' id='tax'>";
  form.insertAdjacentElement("beforeend", divTax);

  let calcBtn = document.createElement("button");
  calcBtn.type = "button";
  calcBtn.textContent = "محاسبه حقوق";
  calcBtn.classList.add("calcBtn");
  form.insertAdjacentElement("beforeend", calcBtn);

  let result = document.createElement("h1");
  result.textContent = "";

  root.insertAdjacentElement("beforeend", form);
  root.insertAdjacentElement("beforeend", result);

  calcBtn.addEventListener("click", function () {
    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let degree = document.getElementById("degree").value;
    let hours = parseFloat(document.getElementById("hours").value);
    let tax = parseFloat(document.getElementById("tax").value);

    let rate;
    if (degree === "دیپلم") rate = 20000;
    else if (degree === "کارشناسی") rate = 30000;
    else if (degree === "کارشناسی ارشد") rate = 40000;
    else if (degree === "دکتری") rate = 50000;

    let salery = rate * hours;
    let pureSalery = salery - (salery * tax) / 100;

    result.textContent = `${fname} ${lname}، حقوق خالص شما ${pureSalery} تومان است.`;
  });

  closeBtn.addEventListener("click", function (e) {
    form.remove();
    result.remove();
    root.insertAdjacentElement("beforeend", btn);
    btn.disabled = false;
    e.target.parentElement.remove();
  });
});
