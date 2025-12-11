import { targetElement } from "./main.js";
import { exportedimgID } from "./neonsignboards.js";

export function setupDownload() { 
const importedimgID = document.querySelectorAll(`[data-action="${exportedimgID}"]`);
importedimgID.forEach((img)  => img.addEventListener('click', (e) => {
const selectSize = document.createElement('div');
selectSize.id = "selectSize";
selectSize.className = "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-xl h-[100px] bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 flex items-center justify-center z-50 border-2 border-black rounded-xl shadow-lg";
selectSize.innerHTML = `
<label class="text-white font-bold mx-4">Select Text Size:</label>       
<label>s</label><input type="radio" id="size1" name="textSize" value="text-2xl" class="mx-4">
<label>m</label><input type="radio" id="size1" name="textSize" value="text-4xl" class="mx-4">
<label>l</label><input type="radio" id="size1" name="textSize" value="text-5xl" class="mx-4">
<label>xl</label><input type="radio" id="size1" name="textSize" value="text-9xl" class="mx-4">
<input type="button" id="confirmSize" value="DOWNLOAD" class="ml-6 px-4 py-2 bg-white text-black font-bold rounded-lg cursor-pointer hover:bg-gray-200">
<h1 id="closeSelectSize" class="cursor-pointer text-white font-bold mx-4">X</h1>
`;
document.body.appendChild(selectSize);
targetElement.classList.add('blur-2xl');
document.getElementById('closeSelectSize').addEventListener('click', () => {
document.body.removeChild(selectSize);
targetElement.classList.remove('blur-2xl');
});
confirmSize.addEventListener('click', () => {
const selectedSize = document.querySelector('input[name="textSize"]:checked').value;
const clonedTarget = e.target.parentElement.cloneNode(true);
clonedTarget.classList.remove('text-5xl');
clonedTarget.classList.add(selectedSize);
document.body.removeChild(selectSize);
targetElement.classList.remove('blur-2xl');  
document.body.appendChild(clonedTarget);
domtoimage.toPng(clonedTarget, {
cacheBust: true,
allowTaint: true,
useCORS: true,
width: 2000,
height: 1000,
bgcolor: "black",
fontSize: "64px",

style: {
    transform: 'scale(1)',
    transformOrigin: 'top left',

    
},
filter: function (node) { 
            if (node.classList && node.classList.contains('no-capture')) { 
                    return false;

            }
                return true;    

        }})
.then(function (dataUrl) {
const link = document.createElement('a');
link.download = 'search-container.png';
link.href = dataUrl;
link.click();
document.body.removeChild(clonedTarget);
})
.catch(function (error) {
console.error('Error:', error);
});
});

}))};

