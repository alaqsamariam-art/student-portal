 
// ==========================================
// Smart Student Portal JavaScript
// ==========================================

// عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", function () {

// =============================  
// إخفاء رسائل التنبيه تلقائياً  
// =============================  

setTimeout(function () {  

    let alerts = document.querySelectorAll(".alert");  

    alerts.forEach(function(alert){  

        alert.style.display = "none";  

    });  

},3000);  


// =============================  
// زر العودة للأعلى  
// =============================  

let topButton = document.getElementById("topBtn");  

window.onscroll = function(){  

    if(topButton){  

        if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){  

            topButton.style.display = "block";  

        }else{  

            topButton.style.display = "none";  

        }  

    }  

};  


// =============================  
// الوضع الليلي  
// =============================  

const darkModeBtn = document.getElementById("darkModeBtn");  

if(localStorage.getItem("theme")=="dark"){  

    document.body.classList.add("dark-mode");  

}  

if(darkModeBtn){  

    darkModeBtn.addEventListener("click",function(){  

        document.body.classList.toggle("dark-mode");  

        if(document.body.classList.contains("dark-mode")){  

            localStorage.setItem("theme","dark");  

        }else{  

            localStorage.setItem("theme","light");  

        }  

    });  

}

});

// ==========================================
// رسالة تأكيد قبل الحذف
// ==========================================

function confirmDelete(){

return confirm("هل أنت متأكد من حذف هذا العنصر؟");

}
