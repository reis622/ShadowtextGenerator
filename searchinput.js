import { getıdandaddClass } from "./neonsignboards.js";
import { setupDownload } from './htmltocanvas.js';
let  exportedinputValue = "";
export { exportedinputValue };

export function renderSearchInput() {
    
    const containerDiv = document.createElement('div');
    containerDiv.id = "searchinputcontainer";
    containerDiv.className = "relative flex items-center w-xl"; 

    // HTML kodunu tek bir string olarak tanımlayın
    const htmlContent = `
    <img src="rightarrow.png" alt="" id="searchIcon" class="absolute block mt-20 h-8 select-none   right-0 rounded-2xl p-1 transition-all cursor-pointer duration-500 w-12  z-10 no-capture" draggable="false"></img>
    <input type="text" name="" id="justinput" value="I LOVE YOU" placeholder="Enter the text..." class="font-search font-bold text-center w-full h-8 rounded-xl pl-2 py-3 
    focus:pr-18 mt-20  bg-gradient-to-r from-gray-500 to-gray-400  focus:ring-2 focus:ring-blue-300 outline-none  focus:text-left placeholder-hide-on-focus scale-z-1 no-capture">
    `;
        
    containerDiv.innerHTML = htmlContent;
    return containerDiv;
}

export function setupSearchLogic(justinput, searchIcon, onClicktoText) {

// 1. İKONUN SAĞDA KONUMLANMASI VE HOVER STİLLERİNİ YÖNETEN FONKSİYON
function applyforValue() {
    if (justinput.value.trim().length === 0) {
        searchIcon.style.pointerEvents = "none";
        searchIcon.classList.remove("w-16");
        searchIcon.classList.add("bg-transparent","w-12");
    }
     else {
        // Değer varsa: Tıklanabilir ve Hover efekti var
        searchIcon.style.pointerEvents = "auto";
        searchIcon.classList.remove("w-12");
        searchIcon.classList.add("w-16");
        justinput.classList.add("pr-18");   
        }

    }


justinput.addEventListener("focus", () => {
    applyforValue(); 
});


// --- BLUR OLAYI ---
justinput.addEventListener("blur", () => {
    // Kural 2: Blur anında value kontrolü
    if (justinput.value.length === 0) {      
        searchIcon.style.pointerEvents = "none";
        
    } else { 
            searchIcon.style.pointerEvents = "auto";
            justinput.classList.add("pr-18");
    }
}); 


// --- YAZI YAZILDIKÇA GÜNCELLEME (Input Olayı) ---
justinput.addEventListener("input", () => {
    // Input içine yazı yazıldıkça veya silindikçe, hemen sağ taraf stilini kontrol et.
    // Bu, focus durumunda bile value girildiğinde ikonun hemen tıklanabilir olmasını sağlar.
    if (document.activeElement === justinput) {
        applyforValue();
    }
});



searchIcon.addEventListener("click",() => {
    justinput.focus();
    exportedinputValue = justinput.value;
    if (document.activeElement === justinput && justinput.value.trim().length > 0 ) {
                onClicktoText();
                 setupDownload();
            }
});

document.addEventListener("keydown", (e) => { 
        if (e.key === "Enter") {
            exportedinputValue = justinput.value;
            if (document.activeElement === justinput && justinput.value.trim().length > 0 ) {
                onClicktoText();
                setupDownload();
            }
            
        }

});
}
