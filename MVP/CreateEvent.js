function previewImage(event) {
  const file = event.target.files[0];
  const preview = document.getElementById('imagePreview');
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
      preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }
}

function createEvent() {
  const title = document.getElementById('title').value.trim();
  const location = document.getElementById('location').value.trim();
  const date = document.getElementById('date').value;
  const description = document.getElementById('description').value.trim();
  const preview = document.getElementById('imagePreview').src;

  if (!title || !location || !date) {
    alert("Please fill out all required fields!");
    return;
  }

  const eventData = {
    title,
    location,
    date,
    description,
    image: preview !== window.location.href ? preview : ""
  };

  // Save to localStorage
  let events = JSON.parse(localStorage.getItem("events")) || [];
  events.push(eventData);
  localStorage.setItem("events", JSON.stringify(events));

  alert("Event created successfully 🎉");
  console.log("Saved Event:", eventData);

  // Clear form
  document.getElementById('title').value = "";
  document.getElementById('location').value = "";
  document.getElementById('date').value = "";
  document.getElementById('description').value = "";
  document.getElementById('image').value = "";
  document.getElementById('imagePreview').style.display = "none";
}
