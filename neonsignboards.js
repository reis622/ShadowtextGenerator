import { targetElement } from './main.js';
import { exportedinputValue } from './searchinput.js';

let exportedimgID = "exportedimgID";
export function getıdandaddClass(){
    const newDiv = document.createElement('div');
    newDiv.classList.add('flex', 'flex-row', 'justify-start','items-center', 'gap-8', 'mt-10','flex-wrap', 'w-full', 'h-2.5/3');
    newDiv.id = "neontextcontainer";
    newDiv.innerHTML = `
        <h1 class="text-white overflow-clip text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#0f0,0_0_5px_#0f0,0_0_5px_#0f0,0_0_20px_#0f0,0_0_10px_#0f0,0_0_20px_#0f0,0_0_30px_#0f0] font-black uppercase no-capture break-all line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-red-600 text-center text-5xl leading-14 w-min-content   h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#f7e300,0_0_5px_#f7e300,0_0_5px_#f7e300,0_0_20px_#f7e300,0_0_10px_#f7e300,0_0_20px_#f7e300,0_0_30px_#f7e300] font-black uppercase no-capture break-all line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-white text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ff00ae,0_0_5px_#ff00ae,0_0_5px_#ff00ae,0_0_20px_#ff00ae,0_0_10px_#ff00ae,0_0_20px_#ff00ae,0_0_30px_#ff00ae] font-black uppercase no-capture overflow-hidden break-all line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-green-950 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#bfb8bd,0_0_5px_#bfb8bd,0_0_5px_#bfb8bd,0_0_20px_#bfb8bd,0_0_10px_#bfb8bd,0_0_20px_#bfb8bd,0_0_23px_#bfb8bd] font-black uppercase no-capture overflow-hidden break-all line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-blue-700 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#00d9ff,0_0_5px_#00d9ff,0_0_5px_#00d9ff,0_0_20px_#00d9ff,0_0_10px_#00d9ff,0_0_20px_#00d9ff,0_0_30px_#00d9ff] font-black uppercase break-all no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-white text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ff6600,0_0_5px_#ff6600,0_0_5px_#ff6600,0_0_20px_#ff6600,0_0_10px_#ff6600,0_0_20px_#ff6600,0_0_30px_#ff6600] font-black uppercase break-all no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-purple-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#9d00ff,0_0_5px_#9d00ff,0_0_5px_#9d00ff,0_0_20px_#9d00ff,0_0_10px_#9d00ff,0_0_20px_#9d00ff,0_0_30px_#9d00ff] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-yellow-900 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ffff00,0_0_5px_#ffff00,0_0_5px_#ffff00,0_0_20px_#ffff00,0_0_10px_#ffff00,0_0_20px_#ffff00,0_0_30px_#ffff00] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-white text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ff0000,0_0_5px_#ff0000,0_0_5px_#ff0000,0_0_20px_#ff0000,0_0_10px_#ff0000,0_0_20px_#ff0000,0_0_30px_#ff0000] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-ocean-700 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#00ffcc,0_0_5px_#00ffcc,0_0_5px_#00ffcc,0_0_20px_#00ffcc,0_0_10px_#00ffcc,0_0_20px_#00ffcc,0_0_30px_#00ffcc] font-black uppercase break-all no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-pink-900 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ff66cc,0_0_5px_#ff66cc,0_0_5px_#ff66cc,0_0_20px_#ff66cc,0_0_10px_#ff66cc,0_0_20px_#ff66cc,0_0_30px_#ff66cc] font-black uppercase break-all no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-lime-900 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ccff00,0_0_5px_#ccff00,0_0_5px_#ccff00,0_0_20px_#ccff00,0_0_10px_#ccff00,0_0_20px_#ccff00,0_0_30px_#ccff00] font-black uppercase break-all no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-indigo-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#4d4dff,0_0_5px_#4d4dff,0_0_5px_#4d4dff,0_0_20px_#4d4dff,0_0_10px_#4d4dff,0_0_20px_#4d4dff,0_0_30px_#4d4dff] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-amber-700 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ffaa00,0_0_5px_#ffaa00,0_0_5px_#ffaa00,0_0_20px_#ffaa00,0_0_10px_#ffaa00,0_0_20px_#ffaa00,0_0_30px_#ffaa00] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-emerald-800 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#00ff88,0_0_5px_#00ff88,0_0_5px_#00ff88,0_0_20px_#00ff88,0_0_10px_#00ff88,0_0_20px_#00ff88,0_0_30px_#00ff88] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-rose-800 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#ff1a8c,0_0_5px_#ff1a8c,0_0_5px_#ff1a8c,0_0_20px_#ff1a8c,0_0_10px_#ff1a8c,0_0_20px_#ff1a8c,0_0_30px_#ff1a8c] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-teal-800 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent text-shadow-[0_0_3px_#00e6e6,0_0_5px_#00e6e6,0_0_5px_#00e6e6,0_0_20px_#00e6e6,0_0_10px_#00e6e6,0_0_20px_#00e6e6,0_0_30px_#00e6e6] font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-slate-800 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-gradient-to-r from-purple-400 to-pink-600 font-bold break-all uppercase no-capture shadow-lg overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-gray-900 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-fuchsia-400 shadow-2xl border-4 border-double border-yellow-500 font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-white text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-gradient-to-t from-gray-800 to-gray-600 font-extrabold break-all uppercase no-capture shadow-inner overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-yellow-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-black border-2 border-yellow-400 font-black break-all uppercase no-capture overflow-hidden line-clamp-2">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-fuchsia-500 text-5xl  text-center leading-14  w-min-content h-auto p-5 tracking-wider font-black flex items-center justify-center [text-shadow:1px_1px_0_#000,2px_2px_0_#000,3px_3px_0_#000,4px_4px_0_#000,5px_5px_0_#000] no-capture overflow-hidden break-all">${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-white text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:2px_2px_0_#ff0080,4px_4px_0_#ff0080,6px_6px_0_#ff0080,8px_8px_15px_rgba(255,0,128,0.5)] transform perspective-1000">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-cyan-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:2px_2px_0_#0080ff,4px_4px_0_#0080ff,6px_6px_0_#0040ff,8px_8px_20px_rgba(0,128,255,0.6)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-lime-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#00ff00,6px_6px_0_#00cc00,9px_9px_0_#009900,12px_12px_25px_rgba(0,255,0,0.4)] transform break-words">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-orange-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:1px_1px_0_#ff6600,3px_3px_0_#ff4400,5px_5px_0_#ff2200,7px_7px_0_#cc0000,9px_9px_20px_rgba(255,68,0,0.5)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-violet-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:2px_2px_0_#8000ff,4px_4px_0_#6000cc,6px_6px_0_#400099,8px_8px_0_#200066,10px_10px_30px_rgba(128,0,255,0.6)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-red-700 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#910303,6px_6px_0_#820303,9px_9px_0_#690202,12px_12px_25px_rgba(255, 0, 0,0.4)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-red-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#ff0000,6px_6px_0_#cc0000,9px_9px_0_#990000,12px_12px_25px_rgba(255,0,0,0.4)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-blue-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#0000ff,6px_6px_0_#0000cc,9px_9px_0_#000099,12px_12px_25px_rgba(0,0,255,0.4)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-pink-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#ff00ff,6px_6px_0_#cc00cc,9px_9px_0_#990099,12px_12px_25px_rgba(255,0,255,0.4)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-yellow-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#ffff00,6px_6px_0_#cccc00,9px_9px_0_#999900,12px_12px_25px_rgba(255,255,0,0.4)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-purple-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#800080,6px_6px_0_#640064,9px_9px_0_#480048,12px_12px_25px_rgba(128,0,128,0.4)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-gray-300 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#333333,6px_6px_0_#1a1a1a,9px_9px_0_#000000,12px_12px_25px_rgba(0,0,0,0.5)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        <h1 class="text-orange-400 text-center text-5xl leading-14 w-min-content h-auto p-5 tracking-wider flex items-center justify-center bg-transparent font-black uppercase break-all no-capture overflow-hidden line-clamp-2 [text-shadow:3px_3px_0_#ff8c00,6px_6px_0_#cc7000,9px_9px_0_#995400,12px_12px_25px_rgba(255,140,0,0.4)] transform">
        ${exportedinputValue}
        <img data-action=${exportedimgID} class="w-6 h-6 inline-block ml-5 hover:scale-125 cursor-pointer no-capture" src="dowloadicon.png" alt="">
        </h1>
        `;

    if (document.getElementById('neontextcontainer')) {
        const existingDiv = document.getElementById('neontextcontainer');
        targetElement.replaceChild(newDiv, existingDiv);
     }  
    else{
    targetElement.appendChild(newDiv);  
        
     }
}

export { exportedimgID };
