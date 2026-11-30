window.addEventListener("message", (e) => {
	if (e.source !== window || e.data?.type !== "TO_ELF") return;


	window.tData = e.data.data.threads;
	displayAllThreads(tData);
})

function notificationOriginColor (origin) {
	switch (origin) {
	  case "Firefox": return "#ff00ff"; break;
	  case "qBittorrent": return "#00ffff"; break;
	  default: return "#ff0000"; break;
	}
}
function notificationImgOrigin (origin) {
	switch (origin) {
	  case "Firefox": return "https://i.ibb.co/GfM90MKM/02.png"; break;
	  case "qBittorrent": return "https://i.ibb.co/GfM90MKM/02.png"; break;
	  default: return "https://i.ibb.co/0jmPG3rN/mrmaid.jpg"; break;
	}
}

function displayAllThreads() {
	for(let i = 0; i < window.tData._4chanTW.length; i++) {
	  document.getElementById("threadsContainer").innerHTML += 
	  `<div class="n-row-post">
			<a href="${window.tData._4chanTW[i].threadLink}" class="post-image-container">
				<img class="posted-image" src="https://${window.tData._4chanTW[i].img}" alt="avatar" loading="lazy" />
			</a>
			<div>
				<p class="thread-title">${window.tData._4chanTW[i].title}</p>
				<p class="thread-data">${window.tData._4chanTW[i].hour} - <span>${window.tData._4chanTW[i].replies}<span style="background: var(--accent-color); color: black;">${window.tData._4chanTW[i].nReplies}</span></span> - <span >${window.tData._4chanTW[i].board}</span></p>
				<p class="thread-content spleen">${window.tData._4chanTW[i].tContent}</p>
			</div>
		</div>` ;
	}
}

