const button = document.getElementById("gen-btn");
const messageList = document.getElementById("message-list");
const reset = document.getElementById("reset-btn");
const intervals = ["m2", "M2", "m3", "M3", "P4", "P5", "m6", "M6", "m7", "M7", "P8", "A4", "d5"]
const dropdown = document.getElementById("interval-nums")

button.addEventListener("click", () => {
  const selectedAction = dropdown.value;

  switch (selectedAction) {
    case "1": 
      let result = [];
          for (let i = 0; i < intervals.length - 12; i++) {
            const randomIndex = Math.floor(Math.random() * intervals.length);
            result.push(intervals[randomIndex]);
          }
          const line = document.createElement("p");
          line.textContent = result.join(" - ");
          messageList.appendChild(line);
    break;

    case "2": 
      let secondResult = [];
          for (let i = 0; i < intervals.length - 11; i++) {
            const randomIndex = Math.floor(Math.random() * intervals.length);
            secondResult.push(intervals[randomIndex]);
          }
          const secondLine = document.createElement("p");
          secondLine.textContent = secondResult.join(" - ");
          messageList.appendChild(secondLine);
    break;

    case "3": 
      let thirdResult = [];
          for (let i = 0; i < intervals.length - 10; i++) {
            const randomIndex = Math.floor(Math.random() * intervals.length);
            thirdResult.push(intervals[randomIndex]);
          }
          const thirdLine = document.createElement("p");
          thirdLine.textContent = thirdResult.join(" - ");
          messageList.appendChild(thirdLine);
    break;
  
    case "4": 
      let fourthResult = [];
          for (let i = 0; i < intervals.length - 9; i++) {
            const randomIndex = Math.floor(Math.random() * intervals.length);
            fourthResult.push(intervals[randomIndex]);
          }
          const fourthLine = document.createElement("p");
          fourthLine.textContent = fourthResult.join(" - ");
          messageList.appendChild(fourthLine);
    break;
};

})

reset.addEventListener("click", () => {
  messageList.replaceChildren();
});


// const result = [];
//         for (let i = 0; i < intervals.length - 9; i++) {
//           const randomIndex = Math.floor(Math.random() * intervals.length);
//           result.push(intervals[randomIndex]);
//         }
//         const line = document.createElement("p");
//         line.textContent = result.join(", ");
//         messageList.appendChild(line);

//   }