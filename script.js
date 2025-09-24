let currentDate = document.getElementById('date');
let presentTime = document.getElementById('time');
let startButton = document.getElementById('start');
let stopButton = document.getElementById('stop');
let heading = document.getElementById('heading');
// This variable will store the ID of the interval,
// which is needed to stop it later.
let intervalId;

// Start the clock when the START button is clicked
startButton.addEventListener('click', () => {
	// Only start a new interval if one is not already running
	if (!intervalId) {
		intervalId = setInterval(() => {
			let now = new Date();
			let date = now.toLocaleDateString();
			currentDate.innerText = date;
			let time = now.toLocaleTimeString();
			presentTime.innerText = time
		}, 1000);
	}
	heading.style.fontSize = "1.5rem";
	heading.style.marginTop = "5px";
	heading.style.marginBottom = "2px";
	heading.style.textDecoration = "underline";
});

// Stop the clock when the STOP button is clicked
const popup = document.getElementById('popup-message');
stopButton.addEventListener('click', () => {
	// Clear the interval using the stored ID
	clearInterval(intervalId);

	// Reset the ID variable to prevent starting multiple timers
	intervalId = null;
	popup.classList.remove('hidden');
	popup.classList.add('visible');

	// Use setTimeout to hide the pop-up after 3 seconds
	setTimeout(() => {
		popup.classList.remove('visible');
		popup.classList.add('hidden');
	}, 3000); // 3000 milliseconds = 3 seconds
});
//linear-gradient(135deg, #000000, #00ffff)


let dark = document.getElementById('dark')
dark.addEventListener('click', () => {
	document.body.style.background = "linear-gradient(270deg, #000000 0%, #0a0a0a 20%, #000000 40%, #1a1a1a 60%, #0a0a0a 80%, #000000 100%)";
	document.body.style.backgroundSize = "300% 300%";
	document.body.style.animation = "neonFlow 40s ease infinite";
	currentDate.style.color = "#00ffcc";
	presentTime.style.color = "#00ffcc";
	document.getElementById('heading').style.color = "#00ffcc";
	document.getElementById('start').style.color = "#00ffcc";
	document.getElementById('stop').style.color = "#00ffcc";


})

document.getElementById('cool').addEventListener('click', () => {
	document.body.style.background = "linear-gradient(270deg, #0a0a1a 0%, #0d1a2d 20%, #1a2d3d 40%, #0a1a2d 60%, #0d1a2d 80%, #0a0a1a 100%)";
	document.body.style.backgroundSize = "300% 300%";
	document.body.style.animation = "neonFlow 40s ease infinite";
	currentDate.style.color = "#59e4fcff";
	presentTime.style.color = "#59e4fcff";
	document.getElementById('heading').style.color = "#59e4fcff";
	document.getElementById('start').style.color = "#59e4fcff";
	document.getElementById('stop').style.color = "#59e4fcff";
});

// // Light Neon Gradient
document.getElementById('light').addEventListener('click', () => {
	document.body.style.background = "linear-gradient(270deg, #e0e0ff 0%, #c8d1ff 20%, #b0c2ff 40%, #c8d1ff 60%, #e0e0ff 80%, #e0e0ff 100%)";
	document.body.style.backgroundSize = "300% 300%";
	document.body.style.animation = "neonFlow 10s ease infinite";
	currentDate.style.color = "#5f5b5bf5";
	presentTime.style.color = "#5f5b5bf5";
	document.getElementById('heading').style.color = "#5f5b5bf5";
	document.getElementById('start').style.color = "#352e2ef5";
	document.getElementById('stop').style.color = "#352e2ef5";

});



// const showBtn = document.getElementById('show-message-btn');

// showBtn.addEventListener('click', () => {
// Show the pop-up
// popup.classList.remove('hidden');
// popup.classList.add('visible');

// Use setTimeout to hide the pop-up after 3 seconds
// setTimeout(() => {
// popup.classList.remove('visible');
// popup.classList.add('hidden');
// }, 3000); // 3000 milliseconds = 3 seconds
// });
