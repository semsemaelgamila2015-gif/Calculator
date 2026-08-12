const display_area = document.getElementById("display_area");
const container = document.getElementById("container");

// 1. دالة حساب الناتج الإجمالي
function calc() {
    try {
        let calculation = display_area.textContent;
        
        // تحويل علامات العرض النصية إلى علامات برمجية يفهمها الكود لتجنب الأخطاء
        calculation = calculation.replace(/÷/g, '/').replace(/×/g, '*');
        
        // حساب الناتج وعرضه
        if (calculation) {
            display_area.textContent = eval(calculation);
        }
    } catch (e) {
        display_area.textContent = "Error";
    }
}

// 2. دالة حذف آخر رمز (زر DEL)
function Delete() {
    let currentText = display_area.textContent;
    if (currentText === "Error") {
        display_area.textContent = "";
    } else {
        display_area.textContent = currentText.slice(0, -1);
    }
}

// 3. دالة إضافة الأرقام والرموز للشاشة
function Add(buttonText) {
    if (display_area.textContent === "Error") {
        display_area.textContent = buttonText;
    } else {
        display_area.textContent += buttonText;
    }
}

// دالة مسح الشاشة بالكامل (زر C)
function clearAll() {
    display_area.textContent = "";
}

// 4. مراقب الأحداث عند الضغط على الأزرار داخل الحاوية
container.addEventListener("click", function(e) {
    if (e.target.nodeName === "BUTTON") {
        let buttonText = e.target.textContent;

        if (buttonText === "=") {
            calc();
        } else if (buttonText === "DEL") {
            Delete();
        } else if (buttonText === "C") {
            clearAll();
        } else {
            Add(buttonText);
        }
    }
});