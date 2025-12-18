/*The solution to draggable elements was inspired by w3schools solution on creating a [Draggable HTML Element](https://www.w3schools.com/howto/howto_js_draggable.asp).*/

dragElement(document.getElementById('plant1'));
dragElement(document.getElementById('plant2'));
dragElement(document.getElementById('plant3'));
dragElement(document.getElementById('plant4'));
dragElement(document.getElementById('plant5'));
dragElement(document.getElementById('plant6'));
dragElement(document.getElementById('plant7'));
dragElement(document.getElementById('plant8'));
dragElement(document.getElementById('plant9'));
dragElement(document.getElementById('plant10'));
dragElement(document.getElementById('plant11'));
dragElement(document.getElementById('plant12'));
dragElement(document.getElementById('plant13'));
dragElement(document.getElementById('plant14'));

/*"A closure is the combination of a function bundled together (enclosed) 
with references to its surrounding state (the lexical environment). 
In other words, a closure gives you access to an outer function’s scope 
from an inner function." Create a closure so that you can track the dragged element*/

function dragElement(terrariumElement) {
	//set 4 positions for positioning on the screen
	let pos1 = 0,
		pos2 = 0,
		pos3 = 0,
		pos4 = 0;
	terrariumElement.onpointerdown = pointerDrag;

	function pointerDrag(e) {
		e.preventDefault();
		console.log(e);
		// get the initial mouse cursor position for pos3 and pos4
		pos3 = e.clientX;
		pos4 = e.clientY;
		// when the mouse moves, start the drag
		document.onpointermove = elementDrag;
		// when the mouse is lifted, stop the drag
		document.onpointerup = stopElementDrag;
	}

	function elementDrag(e) {
		// calculate the new cursor position
		// pos1 = where the Xmouse WAS - where it IS
		pos1 = pos3 - e.clientX;
		// pos2 = where the Ymouse WAS - where it IS
		pos2 = pos4 - e.clientY;
		//reset pos3 to current location of Xmouse
		pos3 = e.clientX;
		//reset pos4 to current location of Ymouse
		pos4 = e.clientY;
		console.log(pos1, pos2, pos3, pos4);
		// set the element's new position:
		terrariumElement.style.top = terrariumElement.offsetTop - pos2 + 'px';
		terrariumElement.style.left = terrariumElement.offsetLeft - pos1 + 'px';
	}

	function stopElementDrag() {
		// stop calculating when mouse is released
		document.onpointerup = null;
		document.onpointermove = null;
	}
}

// Created array of prompts, target = number of plants needed 
let prompts = [
    { text: "Place 3 plants", target: 3 },
    { text: "Place 5 plants", target: 5 },
    { text: "Place all plants", target: 14 }
  ];
  
  // Game variables 
  // Players current score
  let score = 0;
  // Index of current prompt
  let current = 0;
  // Countdown timer 
  let timeLeft = 10;
  // Reference to setInterval
  let timer;
  
  // DOM elements
  const promptDisplay = document.getElementById("prompt"); // Element showing prompt
  const timerDisplay = document.getElementById("timer"); // Element showing countdown timer
  const feedbackDisplay = document.getElementById("feedback"); // Element showing feedback after check
  const scoreDisplay = document.getElementById("score"); // Element showing current score
  const checkButton = document.getElementById("checkBtn"); // Button to check answer
  const nextButton = document.getElementById("nextBtn"); // Button for moving to next prompt
  const jar = document.getElementById("terrarium"); // Reference to terrarium container
  
  // Function to count the amount of plants inside the terrarium
  function countPlants() {
    const jarRect = jar.getBoundingClientRect(); // Get position and size of the jar
    let count = 0;
    
    // For loop through all 14 plants
    for (let i = 1; i <= 14; i++) {
      const plant = document.getElementById("plant" + i);
      const rect = plant.getBoundingClientRect(); // Get position and size of the plant
  
      // Center of the plant
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
  
      // Checks if the center of the plant is inside the jar
      if (
        centerX > jarRect.left &&
        centerX < jarRect.right &&
        centerY > jarRect.top &&
        centerY < jarRect.bottom
      ) {
        count++; // Increment count if plant is inside the jar
      }
    }
    // Returns the total number of plants inside the jar
    return count;
  }
  
  // Function to start the countdown timer
  function startTimer() {
    timerDisplay.textContent = "Time: " + timeLeft + "s"; // Display time remaining
    clearInterval(timer); // Clears timer

    timer = setInterval(() => {
      timeLeft--; // Decrease timer by 1 second
      timerDisplay.textContent = "Time: " + timeLeft + "s"; // Update timer display
      
      // if time runs out
      if (timeLeft <= 0) {
        clearInterval(timer); // Stop timer
        feedbackDisplay.textContent = "Time's up!"; // Show message
      }
    }, 1000); // Runs every 1000ms (1sec)
  }

  // Function to start a new prompt
  function startPrompt() {
    feedbackDisplay.textContent = ""; // Clears feedback text
    timeLeft = 10; // Resets timer back to 10 seconds
    promptDisplay.textContent = prompts[current].text; // Show current prompt
    startTimer(); // Start timer
    checkButton.disabled = false; // Enable check button
    nextButton.style.display = "none"; // Shows next button until after user checks answer
} 

  // Function to check user's answer
  function checkAnswer() {
    clearInterval(timer); // Stops timer when checking
    const placed = countPlants(); // Count how many plants are in the jar
    if (placed === prompts[current].target) {
      score += 100; // If prompt is successful, add 100 points to score
      feedbackDisplay.textContent = "Correct! +100 points"; // show feedback
    } else {
      feedbackDisplay.textContent = "Incorrect! You placed " + placed + " plants."; // show feedback
    }
    scoreDisplay.textContent = "Score: " + score; // Update score display
    checkButton.disabled = true; // Disable check button until next prompt
    nextButton.style.display = "inline-block"; // show next button to continue
  }
  
  // Function to move to next prompt
  function nextPrompt() {
    current++; // Moves to next prompt
    if (current < prompts.length) {
      startPrompt(); // Start next prompt if any
    } else {
      promptDisplay.textContent = "Game Over!"; // End message if no prompts left
      nextButton.style.display = "none"; // Hide next button
    }
  }
  
  // Button Event Listeners
  checkButton.addEventListener("click", checkAnswer); // Run checkAnswer on click
  nextButton.addEventListener("click", nextPrompt); // Run nextPrompt on click
  
  // Start first prompt when page loads
  startPrompt();