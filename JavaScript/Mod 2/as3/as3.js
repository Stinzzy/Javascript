let koirat = [];

for (let i = 0; i < 6; i++) {
    let name = prompt(`Enter the name of dog ${i + 1}:`);
    koirat.push(name);
}

koirat.sort();
koirat.reverse();

document.write("<h2>Dog name is reverse alphabetical order:</h2>");
document.write("<ul>")
for (let i = 0; i < koirat.length; i++) {
    document.write(`<li>${koirat[i]}</li>`);
}
document.write("</ul>");