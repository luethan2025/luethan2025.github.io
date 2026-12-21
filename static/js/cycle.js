const smolVideo = document.getElementById('hololive-English-Smol');

if (smolVideo) {
  cycleVideo(smolVideo, JSON.parse(smolVideo.dataset.videos));
}

function cycleVideo(video, videos) {
  if (videos.length === 0) {
    return;
  }

  const savedIndex = Number(localStorage.getItem(video.id));
  const index =
    Number.isInteger(savedIndex) && savedIndex >= 0
      ? savedIndex % videos.length
      : 0;

  video.src = videos[index];
  localStorage.setItem(video.id, String((index + 1) % videos.length));
}
