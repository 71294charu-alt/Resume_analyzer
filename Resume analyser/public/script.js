document.getElementById('uploadForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData();
  const file = document.getElementById('resume').files[0];
  if (!file) {
    showError('Please select a file.');
    return;
  }
  formData.append('resume', file);

  try {
    const response = await fetch('/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await response.json();
    if (response.ok) {
      displayResults(data);
    } else {
      showError(data.error || 'An error occurred.');
    }
  } catch (error) {
    showError('Network error. Please try again.');
  }
});

function displayResults(data) {
  document.getElementById('results').style.display = 'block';
  document.getElementById('error').style.display = 'none';
  document.getElementById('score').textContent = data.score;
  document.getElementById('summary').textContent = data.summary;
  populateList('strengths', data.strengths);
  populateList('weaknesses', data.weaknesses);
  populateList('missing', data.missing);
  populateList('suggestions', data.suggestions);
}

function populateList(id, items) {
  const ul = document.getElementById(id);
  ul.innerHTML = '';
  if (Array.isArray(items)) {
    items.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
  }
}

function showError(message) {
  document.getElementById('results').style.display = 'none';
  document.getElementById('error').style.display = 'block';
  document.getElementById('error').textContent = message;
}