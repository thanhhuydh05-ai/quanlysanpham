### script.js

```javascript
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productQty = document.getElementById("productQty");

const addBtn = document.getElementById("addBtn");

const productList = document.getElementById("productList");

const totalMoney = document.getElementById("totalMoney");

let total = 0;

addBtn.addEventListener("click", function () {

    // Kiểm tra dữ liệu
    if (
        productName.value === "" ||
        productPrice.value === "" ||
        productQty.value === ""
    ) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    // Tính tiền sản phẩm
    let price = Number(productPrice.value);
    let qty = Number(productQty.value);

    let money = price * qty;

    // Tạo thẻ li
    const li = document.createElement("li");

    li.innerHTML =
        "Tên SP: <b>" + productName.value + "</b><br>" +
        "Giá: " + price + " VNĐ<br>" +
        "Số lượng: " + qty + "<br>" +
        "Thành tiền: <b>" + money + " VNĐ</b>";

    // Thêm vào danh sách
    productList.appendChild(li);

    // Cộng tổng tiền
    total += money;

    // Hiển thị tổng tiền
    totalMoney.textContent = total;

    // Xóa dữ liệu nhập
    productName.value = "";
    productPrice.value = "";
    productQty.value = "";

});
```
