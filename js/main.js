// const sheet = [...document.styleSheets].find(
//   s => s.href && s.href.includes("style.css")
// );


// async function renderMap() {
//   try {
//     const response = await fetch('../assests/mapLayout_full.json');
//     if (!response.ok) throw new Error('Map JSON not found!');
//     const data = await response.json();
//     const mapContainer = document.getElementsByClassName("container")[0];
//     Object.entries(data).forEach(([roomName, elements]) => {
//       elements.forEach((ele, i) => {
//         const div = document.createElement('div');
//         div.className = 'wall';
//         div.id = `${ele.id}`;
//         mapContainer.appendChild(div);
//         let css = `
//         #${div.id} {
//           position: absolute;
//           width: ${ele.width};
//           height: ${ele.height};
//           top: ${ele.top};
//           left: ${ele.left};
//       `;

//         if (ele.transform) css += `transform: ${ele.transform};`;
//         if (ele['border-radius']) css += `border-radius: ${ele['border-radius']};`;
//         if (ele['transform-origin'])
//           css += `transform-origin: ${ele['transform-origin']};`;

//         css += '}';

//         sheet.insertRule(css, sheet.cssRules.length);
//       });
//     })
//   } catch (err) {
//     console.error("Error rendering map:", err);
//   }
// }

// window.addEventListener('load', renderMap);