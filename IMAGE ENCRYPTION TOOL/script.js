function encryptImage() {
  const fileInput = document.getElementById('imageInput');
  const key = document.getElementById('encryptionKey').value;
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  if (!fileInput.files[0] || !key) {
    alert("Please select an image and enter a key.");
    return;
  }

  let keyChar = parseInt(key);
  if (isNaN(keyChar)) {
    alert("Please enter a valid number as key.");
    return;
  }

  // Wrap key in safe XOR range (0-255)
  keyChar = keyChar % 256;

  const reader = new FileReader();
  reader.onload = function(event) {
    const img = new Image();
    img.onload = function() {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        data[i] ^= keyChar;     // Red
        data[i+1] ^= keyChar;   // Green
        data[i+2] ^= keyChar;   // Blue
        // Alpha stays same (data[i+3])
      }

      ctx.putImageData(imageData, 0, 0);
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(fileInput.files[0]);
}