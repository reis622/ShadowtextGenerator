import { getıdandaddClass } from './neonsignboards.js';
import { renderSearchInput, setupSearchLogic} from './searchinput.js';
import { setupDownload} from './htmltocanvas.js';


export const targetElement = document.getElementById('search-container'); // Varsayalım ki HTML'de bu ID'li bir div var.
const searchComponent = renderSearchInput();
targetElement.appendChild(searchComponent);



const justinput = document.getElementById('justinput');
const searchIcon = document.getElementById('searchIcon');

if (justinput && searchIcon) { 
      setupSearchLogic(justinput, searchIcon, getıdandaddClass);
      searchIcon.click();
}


// 3. Bileşen DOM'a eklendikten sonra JavaScript mantığını (event listeners) başlat
//setupSearchLogic();
